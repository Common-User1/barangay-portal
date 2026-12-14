// Mga salin para sa admin area: mga request, pagsusuri, at mga abiso.

export const adminEn = {
  "admin.nav.label": "Admin",
  "admin.nav.requests": "Requests",
  "admin.nav.announcements": "Announcements",
  "role.resident": "Resident",
  "role.staff": "Staff",
  "role.admin": "Admin",

  "admin.requests.title": "Requests",
  "admin.requests.subtitle":
    "Review residents' requests and update their status.",
  "admin.requests.loading": "Loading requests...",

  "stats.total": "Total requests",
  "stats.waiting": "Waiting",
  "stats.approved": "Approved",
  "stats.rejected": "Not approved",

  "table.search.label": "Search requests",
  "table.search.placeholder": "Search by name, reference number, or document",
  "table.filter.label": "Filter by status",
  "table.filter.all": "All statuses",
  "table.empty.title": "No requests yet",
  "table.empty.body":
    "Residents' requests will appear here as soon as someone submits one. You can try it on the Request page.",
  "table.empty.action": "Go to the request form",
  "table.noMatch.title": "Nothing matches your search",
  "table.noMatch.body": "Try a different name, reference number, or status.",
  "table.noMatch.action": "Clear search",
  "table.count": "Showing {shown} of {total} requests.",
  "table.caption": "List of requests",
  "table.col.reference": "Reference",
  "table.col.name": "Name",
  "table.col.document": "Document",
  "table.col.date": "Date",
  "table.col.status": "Status",
  "table.col.action": "Action",
  "table.review": "Review",

  "review.back": "Back to the list",
  "review.loading": "Loading request...",
  "review.notFound.title": "Request not found",
  "review.notFound.body":
    "It may have been deleted or the link may be wrong. Go back to the list to see current requests.",
  "review.details": "Request details",
  "review.row.reference": "Reference number",
  "review.row.name": "Name",
  "review.row.address": "Address",
  "review.row.mobile": "Mobile number",
  "review.row.purpose": "Purpose",
  "review.row.fee": "Fee",
  "review.row.requirements": "Required documents",
  "review.row.submitted": "Submitted",
  "review.update.title": "Update status",
  "review.done": "This request is complete. There are no further steps.",
  "review.comment.label":
    "Comment for the resident (required when asking for information or not approving)",
  "review.comment.placeholder":
    "Example: Valid ID is missing. Please bring a copy.",
  "review.comment.required":
    "Add a reason in the comment so the resident understands.",
  "review.saving": "Saving...",
  "review.updated": "Status updated: {status}.",
  "review.timeline": "Timeline",

  "action.under_review": "Start review",
  "action.approved": "Approve",
  "action.rejected": "Do not approve",
  "action.ready_for_pickup": "Mark ready for pickup",

  "ann.title": "Announcements",
  "ann.subtitle":
    "Post announcements for residents. Published ones appear on the home page.",
  "ann.add": "Add an announcement",
  "ann.all": "All announcements",
  "ann.field.title": "Title",
  "ann.field.body": "Content",
  "ann.field.titlePlaceholder": "Example: Office closed on Monday",
  "ann.field.bodyPlaceholder":
    "Write the announcement for residents. Up to 500 characters.",
  "ann.field.publish":
    "Publish now (visible to the public on the home page)",
  "ann.post": "Post announcement",
  "ann.saveChanges": "Save changes",
  "ann.saving": "Saving...",
  "ann.postedOn": "Posted on {date}",
  "ann.badge.published": "Published",
  "ann.badge.hidden": "Hidden",
  "ann.edit": "Edit",
  "ann.hide": "Hide from public",
  "ann.publish": "Publish",
  "ann.delete": "Delete",
  "ann.confirm.label": "Confirm deletion",
  "ann.confirm.text":
    "Are you sure you want to delete this announcement? This cannot be undone.",
  "ann.confirm.yes": "Yes, delete",
  "ann.confirm.deleting": "Deleting...",
  "ann.confirm.no": "No",
  "ann.empty.title": "No announcements yet",
  "ann.empty.body":
    "Use the form above to post your first announcement. It will appear on the home page once published.",
  "ann.loading": "Loading announcements...",
  "ann.msg.created": "Announcement posted.",
  "ann.msg.updated": "Changes saved.",
  "ann.msg.published": "Announcement published.",
  "ann.msg.hidden": "Announcement hidden from the public.",
  "ann.msg.deleted": "Announcement deleted.",

  "validation.ann.title.min":
    "Please enter a title (at least 3 characters).",
  "validation.ann.title.max": "The title can be at most 100 characters.",
  "validation.ann.body.min": "Please enter the announcement text.",
  "validation.ann.body.max":
    "The announcement can be at most 500 characters.",

  "error.listRequests":
    "Could not load the list of requests. Please try again.",
  "error.requestDetail":
    "Could not load the request details. Please try again.",
  "error.requestHistory":
    "Could not load the request history. Please try again.",
  "error.updateStatus": "The status could not be updated. Please try again.",
  "error.noPermission":
    "Your account does not have permission to do this.",
  "error.announcements.load": "Could not load announcements.",
  "error.announcements.list":
    "Could not load the list of announcements. Please try again.",
  "error.announcements.create":
    "The announcement could not be posted. Please try again.",
  "error.announcements.update":
    "Your changes could not be saved. Please try again.",
  "error.announcements.toggle":
    "Could not change the announcement's visibility. Please try again.",
  "error.announcements.delete":
    "The announcement could not be deleted. Please try again.",
} as const;

export const adminFil: Record<keyof typeof adminEn, string> = {
  "admin.nav.label": "Admin",
  "admin.nav.requests": "Mga request",
  "admin.nav.announcements": "Mga abiso",
  "role.resident": "Residente",
  "role.staff": "Staff",
  "role.admin": "Admin",

  "admin.requests.title": "Mga request",
  "admin.requests.subtitle":
    "Suriin ang mga request ng mga residente at i-update ang status nila.",
  "admin.requests.loading": "Kinukuha ang mga request...",

  "stats.total": "Kabuuang request",
  "stats.waiting": "Naghihintay",
  "stats.approved": "Aprubado",
  "stats.rejected": "Hindi naaprubahan",

  "table.search.label": "Hanapin ang request",
  "table.search.placeholder":
    "Hanapin ayon sa pangalan, reference number, o dokumento",
  "table.filter.label": "I-filter ayon sa status",
  "table.filter.all": "Lahat ng status",
  "table.empty.title": "Wala pang request",
  "table.empty.body":
    "Lalabas dito ang mga request ng mga residente sa sandaling may mag-submit. Maaari mo itong subukan sa pahina ng Mag-request.",
  "table.empty.action": "Pumunta sa form ng request",
  "table.noMatch.title": "Walang tumugma sa hinahanap mo",
  "table.noMatch.body":
    "Subukan ang ibang pangalan, reference number, o status.",
  "table.noMatch.action": "I-clear ang paghahanap",
  "table.count": "Ipinapakita ang {shown} sa {total} na request.",
  "table.caption": "Listahan ng mga request",
  "table.col.reference": "Reference",
  "table.col.name": "Pangalan",
  "table.col.document": "Dokumento",
  "table.col.date": "Petsa",
  "table.col.status": "Status",
  "table.col.action": "Aksyon",
  "table.review": "Suriin",

  "review.back": "Bumalik sa listahan",
  "review.loading": "Kinukuha ang request...",
  "review.notFound.title": "Walang nahanap na request",
  "review.notFound.body":
    "Maaaring nabura na ito o mali ang link. Bumalik sa listahan para makita ang mga kasalukuyang request.",
  "review.details": "Detalye ng request",
  "review.row.reference": "Reference number",
  "review.row.name": "Pangalan",
  "review.row.address": "Address",
  "review.row.mobile": "Mobile number",
  "review.row.purpose": "Layunin",
  "review.row.fee": "Bayad",
  "review.row.requirements": "Kailangang dokumento",
  "review.row.submitted": "Isinumite",
  "review.update.title": "I-update ang status",
  "review.done": "Tapos na ang request na ito. Wala nang susunod na hakbang.",
  "review.comment.label":
    "Komento para sa residente (kailangan kapag humihingi ng impormasyon o hindi inaprubahan)",
  "review.comment.placeholder":
    "Halimbawa: Kulang ang valid ID. Pakidala ang kopya.",
  "review.comment.required":
    "Maglagay ng dahilan sa komento para maintindihan ng residente.",
  "review.saving": "Sine-save...",
  "review.updated": "Na-update ang status: {status}.",
  "review.timeline": "Timeline",

  "action.under_review": "Simulan ang pagsusuri",
  "action.approved": "Aprubahan",
  "action.rejected": "Hindi aprubahan",
  "action.ready_for_pickup": "Handa na para kunin",

  "ann.title": "Mga abiso",
  "ann.subtitle":
    "Mag-post ng mga abiso para sa mga residente. Ang nailathala ay makikita sa unang pahina.",
  "ann.add": "Magdagdag ng abiso",
  "ann.all": "Lahat ng abiso",
  "ann.field.title": "Pamagat",
  "ann.field.body": "Nilalaman",
  "ann.field.titlePlaceholder": "Halimbawa: Sarado ang opisina sa Lunes",
  "ann.field.bodyPlaceholder":
    "Isulat ang abiso para sa mga residente. Hanggang 500 titik.",
  "ann.field.publish":
    "Ilathala agad (makikita ng publiko sa unang pahina)",
  "ann.post": "I-post ang abiso",
  "ann.saveChanges": "I-save ang pagbabago",
  "ann.saving": "Sine-save...",
  "ann.postedOn": "Na-post noong {date}",
  "ann.badge.published": "Nakalathala",
  "ann.badge.hidden": "Nakatago",
  "ann.edit": "I-edit",
  "ann.hide": "Itago sa publiko",
  "ann.publish": "Ilathala",
  "ann.delete": "Burahin",
  "ann.confirm.label": "Kumpirmahin ang pagbura",
  "ann.confirm.text":
    "Sigurado ka bang buburahin ang abisong ito? Hindi na ito maibabalik.",
  "ann.confirm.yes": "Oo, burahin",
  "ann.confirm.deleting": "Binubura...",
  "ann.confirm.no": "Huwag",
  "ann.empty.title": "Wala pang abiso",
  "ann.empty.body":
    "Gamitin ang form sa itaas para mag-post ng unang abiso. Lalabas ito sa unang pahina kapag nailathala.",
  "ann.loading": "Kinukuha ang mga abiso...",
  "ann.msg.created": "Naipost na ang abiso.",
  "ann.msg.updated": "Na-save ang mga pagbabago.",
  "ann.msg.published": "Nailathala na ang abiso.",
  "ann.msg.hidden": "Naitago na ang abiso sa publiko.",
  "ann.msg.deleted": "Nabura na ang abiso.",

  "validation.ann.title.min":
    "Pakilagay ang pamagat (hindi bababa sa 3 titik).",
  "validation.ann.title.max": "Hanggang 100 titik lang ang pamagat.",
  "validation.ann.body.min": "Pakilagay ang nilalaman ng abiso.",
  "validation.ann.body.max": "Hanggang 500 titik lang ang abiso.",

  "error.listRequests": "Hindi makuha ang listahan ng request. Subukan ulit.",
  "error.requestDetail": "Hindi makuha ang detalye ng request. Subukan ulit.",
  "error.requestHistory":
    "Hindi makuha ang kasaysayan ng request. Subukan ulit.",
  "error.updateStatus": "Hindi na-update ang status. Subukan ulit.",
  "error.noPermission": "Walang pahintulot ang account mo para sa aksyong ito.",
  "error.announcements.load": "Hindi makuha ang mga abiso.",
  "error.announcements.list":
    "Hindi makuha ang listahan ng mga abiso. Subukan ulit.",
  "error.announcements.create": "Hindi na-post ang abiso. Subukan ulit.",
  "error.announcements.update":
    "Hindi na-save ang mga pagbabago. Subukan ulit.",
  "error.announcements.toggle":
    "Hindi napalitan ang katayuan ng abiso. Subukan ulit.",
  "error.announcements.delete": "Hindi nabura ang abiso. Subukan ulit.",
};
