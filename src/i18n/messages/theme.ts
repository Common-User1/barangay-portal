// Mga salin para sa pagpapalit ng light at dark mode.

export const themeEn = {
  "pref.toDark": "Switch to dark mode",
  "pref.toLight": "Switch to light mode",
} as const;

export const themeFil: Record<keyof typeof themeEn, string> = {
  "pref.toDark": "Lumipat sa dark mode",
  "pref.toLight": "Lumipat sa light mode",
};
