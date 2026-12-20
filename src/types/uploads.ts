export type RequirementMode = "upload" | "in_person";

export type DocumentRequirement = {
  key: string;
  mode: RequirementMode;
  isRequired: boolean;
  sortOrder: number;
};

export type UploadStatus = "uploading" | "done" | "error";

export type UploadItem = {
  id: string;
  name: string;
  size: number;
  status: UploadStatus;
  // Susi ng salin ng error (kapag status ay "error")
  errorKey?: string;
  // Lokasyon sa storage (kapag status ay "done")
  path?: string;
  // Ang orihinal na file, para magamit sa pag-retry
  file: File;
};

// Ang ipinapadala sa submit_request
export type UploadedFilePayload = {
  requirement_key: string;
  path: string;
  name: string;
};
