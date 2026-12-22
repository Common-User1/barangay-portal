// Mga salin para sa app shell (header, sidebar) at sa Overview ng admin.

export const shellEn = {
  "shell.menu.title": "Navigation",
  "shell.userMenu": "Account menu",
  "shell.viewSite": "View public site",
  "shell.section.manage": "Manage",
  "nav.home": "Home",
  "nav.overview": "Overview",

  "admin.overview.title": "Overview",
  "admin.overview.subtitle": "See what needs attention today.",
  "admin.overview.attention": "Needs attention",
  "admin.overview.attentionHint":
    "Most urgent first: overdue, then due soon.",
  "admin.overview.viewAll": "View all requests",
  "admin.overview.empty.title": "Nothing needs attention",
  "admin.overview.empty.body":
    "New requests will appear here as soon as residents submit them.",
} as const;

export const shellFil: Record<keyof typeof shellEn, string> = {
  "shell.menu.title": "Nabigasyon",
  "shell.userMenu": "Menu ng account",
  "shell.viewSite": "Tingnan ang pampublikong site",
  "shell.section.manage": "Pamahalaan",
  "nav.home": "Home",
  "nav.overview": "Buod",

  "admin.overview.title": "Buod",
  "admin.overview.subtitle":
    "Tingnan kung ano ang nangangailangan ng aksyon ngayon.",
  "admin.overview.attention": "Nangangailangan ng aksyon",
  "admin.overview.attentionHint":
    "Pinakamaapura ang una: lampas na, tapos malapit nang lumampas.",
  "admin.overview.viewAll": "Tingnan ang lahat ng request",
  "admin.overview.empty.title": "Walang nangangailangan ng aksyon",
  "admin.overview.empty.body":
    "Lalabas dito ang mga bagong request kapag nag-submit ang mga residente.",
};
