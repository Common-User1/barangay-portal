"use client";

import { useRef, useState } from "react";
import { compressImage } from "@/lib/image-compress";
import {
  checkFileType,
  MAX_FILE_BYTES,
  MAX_FILES_PER_REQUIREMENT,
} from "@/lib/upload-validation";
import { uploadRequirementFile } from "@/services/uploads.service";
import type { UploadedFilePayload, UploadItem } from "@/types/uploads";

// Ang bawat file ay ina-upload agad pagkapili. Ang mga file ay naka-grupo ayon sa requirement.
export function useRequirementUploads() {
  const sessionRef = useRef<string | null>(null);
  const [items, setItems] = useState<Record<string, UploadItem[]>>({});
  // Susi ng salin ng error kada requirement (halimbawa lampas sa limitasyon)
  const [limitErrors, setLimitErrors] = useState<Record<string, boolean>>({});

  function patch(key: string, id: string, changes: Partial<UploadItem>) {
    setItems((prev) => ({
      ...prev,
      [key]: (prev[key] ?? []).map((item) =>
        item.id === id ? { ...item, ...changes } : item
      ),
    }));
  }

  async function runUpload(key: string, id: string, original: File) {
    const check = await checkFileType(original);
    if (!check.ok) {
      patch(key, id, { status: "error", errorKey: check.errorKey });
      return;
    }

    // Pinaliliit ang malalaking larawan; hindi ginagalaw ang PDF
    const prepared =
      check.type === "application/pdf" ? original : await compressImage(original);
    const mime =
      prepared === original ? check.type : "image/jpeg";

    if (prepared.size > MAX_FILE_BYTES) {
      patch(key, id, { status: "error", errorKey: "upload.error.size" });
      return;
    }

    try {
      sessionRef.current ??= crypto.randomUUID();
      const path = await uploadRequirementFile(
        sessionRef.current,
        prepared,
        mime
      );
      patch(key, id, { status: "done", path, size: prepared.size, errorKey: undefined });
    } catch (error) {
      patch(key, id, {
        status: "error",
        errorKey:
          error instanceof Error ? error.message : "upload.error.failed",
      });
    }
  }

  function add(key: string, files: File[]) {
    const current = items[key] ?? [];
    const room = Math.max(0, MAX_FILES_PER_REQUIREMENT - current.length);
    const accepted = files.slice(0, room);

    setLimitErrors((prev) => ({ ...prev, [key]: files.length > room }));
    if (accepted.length === 0) return;

    const created: UploadItem[] = accepted.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      status: "uploading",
      file,
    }));

    setItems((prev) => ({ ...prev, [key]: [...(prev[key] ?? []), ...created] }));
    created.forEach((item) => void runUpload(key, item.id, item.file));
  }

  function retry(key: string, id: string) {
    const item = items[key]?.find((entry) => entry.id === id);
    if (!item) return;

    patch(key, id, { status: "uploading", errorKey: undefined });
    void runUpload(key, id, item.file);
  }

  function remove(key: string, id: string) {
    setItems((prev) => ({
      ...prev,
      [key]: (prev[key] ?? []).filter((item) => item.id !== id),
    }));
    setLimitErrors((prev) => ({ ...prev, [key]: false }));
  }

  function reset() {
    sessionRef.current = null;
    setItems({});
    setLimitErrors({});
  }

  const isBusy = Object.values(items).some((list) =>
    list.some((item) => item.status === "uploading")
  );

  // Ang listahan ng matagumpay na na-upload, para sa submit_request
  function payload(requirementKeys: string[]): UploadedFilePayload[] {
    return requirementKeys.flatMap((key) =>
      (items[key] ?? [])
        .filter((item) => item.status === "done" && item.path)
        .map((item) => ({
          requirement_key: key,
          path: item.path as string,
          name: item.name,
        }))
    );
  }

  return {
    items,
    limitErrors,
    isBusy,
    session: () => sessionRef.current,
    add,
    retry,
    remove,
    reset,
    payload,
  };
}
