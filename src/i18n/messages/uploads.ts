// Mga salin para sa checklist at pag-upload ng mga requirement (WP-3b).

export const uploadsEn = {
  "request.step.upload": "Upload",
  "request.upload.heading": "Upload your requirements",
  "request.upload.hint":
    "Take a clear photo or choose a file. JPG, PNG, or PDF, up to 5 MB each.",
  "request.upload.takePhoto": "Take photo",
  "request.upload.chooseFile": "Choose file",
  "request.upload.limit": "Up to {n} files",
  "request.upload.uploading": "Uploading...",
  "request.upload.uploaded": "Uploaded",
  "request.upload.remove": "Remove {name}",
  "request.upload.none": "No file yet",

  "upload.error.type": "Only JPG, PNG, or PDF files are allowed.",
  "upload.error.size": "This file is larger than 5 MB.",
  "upload.error.signature":
    "This file does not look like a valid JPG, PNG, or PDF.",
  "upload.error.limit": "You can upload up to {n} files for this item.",
  "upload.error.failed":
    "The upload failed. Check your connection and try again.",

  "checklist.title": "What you need",
  "checklist.upload": "Upload online",
  "checklist.inPerson": "Bring when you pick it up",

  "req.valid_id": "Valid ID",
  "req.proof_of_address": "Proof of address",
  "req.dti_registration": "DTI registration",
  "req.business_photo": "Photo of the business",
  "req.original_id": "Original valid ID",

  "validation.upload.missing": "Please upload: {items}",
  "validation.upload.busy": "Please wait for the uploads to finish.",
  "error.missingRequirements":
    "Some required files are missing. Please upload them and try again.",
  "error.requirementsLoad":
    "Could not load the list of requirements. Please try again.",
} as const;

export const uploadsFil: Record<keyof typeof uploadsEn, string> = {
  "request.step.upload": "I-upload",
  "request.upload.heading": "I-upload ang iyong mga requirement",
  "request.upload.hint":
    "Kumuha ng malinaw na larawan o pumili ng file. JPG, PNG, o PDF, hanggang 5 MB bawat isa.",
  "request.upload.takePhoto": "Kumuha ng larawan",
  "request.upload.chooseFile": "Pumili ng file",
  "request.upload.limit": "Hanggang {n} file",
  "request.upload.uploading": "Ina-upload...",
  "request.upload.uploaded": "Na-upload na",
  "request.upload.remove": "Alisin ang {name}",
  "request.upload.none": "Wala pang file",

  "upload.error.type": "JPG, PNG, o PDF lang ang pinapayagan.",
  "upload.error.size": "Mas malaki sa 5 MB ang file na ito.",
  "upload.error.signature":
    "Hindi mukhang tamang JPG, PNG, o PDF ang file na ito.",
  "upload.error.limit": "Hanggang {n} file lang ang pwede mong i-upload dito.",
  "upload.error.failed":
    "Hindi natuloy ang pag-upload. Tingnan ang koneksyon mo at subukan ulit.",

  "checklist.title": "Ang kailangan mo",
  "checklist.upload": "I-upload online",
  "checklist.inPerson": "Dalhin sa pagkuha",

  "req.valid_id": "Valid ID",
  "req.proof_of_address": "Patunay ng address",
  "req.dti_registration": "DTI registration",
  "req.business_photo": "Larawan ng negosyo",
  "req.original_id": "Orihinal na valid ID",

  "validation.upload.missing": "Paki-upload ang: {items}",
  "validation.upload.busy": "Hintayin munang matapos ang pag-upload.",
  "error.missingRequirements":
    "May kulang na kailangang file. I-upload ang mga ito at subukan ulit.",
  "error.requirementsLoad":
    "Hindi makuha ang listahan ng mga requirement. Subukan ulit.",
};
