// Mga salin para sa pagtugon ng residente sa paghingi ng kulang na file (WP-3c).

export const residentEn = {
  "action.required.title": "Action required",
  "action.required.body":
    "The barangay needs the files below from you. Upload them to continue your request.",
  "action.required.mobile": "Your mobile number",
  "action.required.mobileHint":
    "Use the number you gave when you made this request, to confirm it is you.",
  "action.required.send": "Send files",
  "action.required.sending": "Sending...",
  "action.required.done":
    "Thank you! Your files were sent and your request is back in review.",
  "action.required.loadError":
    "Could not load what is needed. Please try again.",

  "error.attachDenied":
    "We could not confirm this request. Check your mobile number and try again.",
  "error.attachLocked": "Too many wrong attempts. Please try again in an hour.",
  "error.attachNotNeeded": "This request no longer needs more files.",
  "error.attachFailed": "The files could not be sent. Please try again.",
} as const;

export const residentFil: Record<keyof typeof residentEn, string> = {
  "action.required.title": "Kailangan ng aksyon",
  "action.required.body":
    "Kailangan ng barangay ang mga file sa ibaba mula sa iyo. I-upload ang mga ito para maipagpatuloy ang request mo.",
  "action.required.mobile": "Ang iyong mobile number",
  "action.required.mobileHint":
    "Gamitin ang numerong inilagay mo sa request, para makumpirma na ikaw ito.",
  "action.required.send": "Ipadala ang mga file",
  "action.required.sending": "Ipinapadala...",
  "action.required.done":
    "Salamat! Naipadala na ang mga file at balik na sa pagsusuri ang request mo.",
  "action.required.loadError":
    "Hindi makuha ang kailangan. Subukan ulit.",

  "error.attachDenied":
    "Hindi namin makumpirma ang request na ito. Tingnan ang mobile number mo at subukan ulit.",
  "error.attachLocked":
    "Masyadong maraming maling subok. Subukan ulit pagkalipas ng isang oras.",
  "error.attachNotNeeded": "Hindi na kailangan ng karagdagang file ang request na ito.",
  "error.attachFailed": "Hindi naipadala ang mga file. Subukan ulit.",
};
