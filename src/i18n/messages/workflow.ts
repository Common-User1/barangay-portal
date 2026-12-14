// Mga salin para sa mga bagong status, due date, at talaan ng aktibidad (WP-1).

export const workflowEn = {
  "status.needs_info": "More information needed",
  "status.released": "Released",
  "statusDesc.needs_info":
    "We need more information from you. See the comment below.",
  "statusDesc.released": "Your document has been released.",

  "action.needs_info": "Ask for more information",
  "action.resume_review": "Resume review",
  "action.released": "Mark as released",

  "due.title": "Processing time",
  "due.date": "Due {date}",
  "due.notStarted": "The clock starts when the review begins.",
  "due.paused": "Clock paused while waiting for the resident.",
  "due.onTrack": "On track",
  "due.soon": "Due soon",
  "due.overdue": "Overdue by {n} working day(s)",

  "activity.title": "Activity log",
  "activity.by": "by {name}",
  "activity.system": "System",
  "activity.submitted": "Request submitted",

  "error.invalidTransition":
    "This change is not allowed from the current status.",
} as const;

export const workflowFil: Record<keyof typeof workflowEn, string> = {
  "status.needs_info": "Kailangan ng karagdagang impormasyon",
  "status.released": "Naibigay na",
  "statusDesc.needs_info":
    "May kailangan kaming karagdagang impormasyon mula sa iyo. Tingnan ang komento sa ibaba.",
  "statusDesc.released": "Naibigay na ang iyong dokumento.",

  "action.needs_info": "Humingi ng karagdagang impormasyon",
  "action.resume_review": "Ipagpatuloy ang pagsusuri",
  "action.released": "Markahan bilang naibigay na",

  "due.title": "Oras ng pagproseso",
  "due.date": "Takdang petsa: {date}",
  "due.notStarted": "Magsisimula ang bilang kapag nagsimula ang pagsusuri.",
  "due.paused": "Naka-pause ang bilang habang naghihintay sa residente.",
  "due.onTrack": "Nasa tamang oras",
  "due.soon": "Malapit nang lumampas",
  "due.overdue": "Lampas na ng {n} working day",

  "activity.title": "Talaan ng aktibidad",
  "activity.by": "ni {name}",
  "activity.system": "Sistema",
  "activity.submitted": "Naisumite ang request",

  "error.invalidTransition":
    "Hindi pinapayagan ang pagbabagong ito mula sa kasalukuyang status.",
};
