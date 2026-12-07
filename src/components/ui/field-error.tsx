"use client";

import { CircleAlert } from "lucide-react";
import { useT } from "@/i18n/use-t";

type FieldErrorProps = {
  message?: string;
  id?: string;
};

export function FieldError({ message, id }: FieldErrorProps) {
  const { tMessage } = useT();

  if (!message) return null;

  return (
    <p
      id={id}
      role="alert"
      className="flex items-start gap-1.5 text-sm text-destructive"
    >
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {/* Ang message ay maaaring susi ng salin o ordinaryong teksto */}
      <span>{tMessage(message)}</span>
    </p>
  );
}
