// Mga salin para sa mga bilang ng Overview, mga view ng listahan, at badge ng sidebar (WP-6).

export const overviewEn = {
  "kpi.needsAction": "Needs action",
  "kpi.dueSoon": "Due soon",
  "kpi.overdue": "Overdue",
  "kpi.ready": "Ready to claim",
  "view.needs_action": "Needs action",
  "view.due_soon": "Due soon",
  "view.overdue": "Overdue",
  "view.ready": "Ready to claim",
  "table.col.due": "Due",
  "due.chip.overdue": "Overdue",
  "due.chip.paused": "Paused",
  "due.chip.notStarted": "Not started",
  "shell.badge": "{n} requests need action",
} as const;

export const overviewFil: Record<keyof typeof overviewEn, string> = {
  "kpi.needsAction": "Kailangan ng aksyon",
  "kpi.dueSoon": "Malapit nang lumampas",
  "kpi.overdue": "Lampas na",
  "kpi.ready": "Handa nang kunin",
  "view.needs_action": "Kailangan ng aksyon",
  "view.due_soon": "Malapit nang lumampas",
  "view.overdue": "Lampas na",
  "view.ready": "Handa nang kunin",
  "table.col.due": "Takdang oras",
  "due.chip.overdue": "Lampas na",
  "due.chip.paused": "Naka-pause",
  "due.chip.notStarted": "Hindi pa nagsisimula",
  "shell.badge": "{n} request ang kailangan ng aksyon",
};
