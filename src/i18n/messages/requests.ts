// Mga salin para sa request form, tracker, status, at "Aking mga request".

export const requestsEn = {
  "step.done": "(completed)",
  "step.current": "(current step)",

  "request.title": "Request a document",
  "request.subtitle":
    "Just follow the steps. You no longer need to go to the barangay hall to make a request.",
  "request.progress": "Form progress",
  "request.step.document": "Document",
  "request.step.details": "Details",
  "request.step.review": "Review",
  "request.step.submit": "Submit",

  "request.doc.heading": "Which document do you need?",
  "request.doc.hint": "Choose one.",
  "request.doc.requires": "Requirements: {list}",
  "request.doc.fee": "Fee: {fee}",

  "request.details.heading": "Enter your details",
  "request.details.hint":
    "Make sure your information is correct. Fields marked * are required.",
  "field.fullName": "Full name",
  "field.address": "Address",
  "field.mobile": "Mobile number",
  "field.mobileHint": "11 digits, starting with 09.",
  "field.purpose": "What is the document for?",
  "field.purposePlaceholder": "Example: For a job application",

  "request.review.heading": "Review your request",
  "request.review.hint": "Check that everything is correct before submitting.",
  "review.document": "Document",
  "review.fee": "Fee",
  "review.name": "Name",
  "review.address": "Address",
  "review.mobile": "Mobile number",
  "review.purpose": "Purpose",

  "btn.back": "Back",
  "btn.next": "Next",
  "btn.submit": "Submit",
  "btn.submitting": "Submitting...",

  "request.done.title": "Your request has been submitted!",
  "request.done.reference": "Reference number:",
  "request.done.keep":
    "Keep this reference number so you can track your request.",
  "request.done.account": "This is also saved to your account.",
  "request.done.accountLink": "View it in My requests",
  "request.done.track": "Track your request",
  "request.done.new": "Make another request",

  "validation.document": "Choose the document you want to request.",
  "validation.fullName": "Please enter your full name.",
  "validation.address":
    "Your address is incomplete. Please include the street and purok.",
  "validation.mobile":
    "Enter an 11-digit mobile number, for example 09171234567.",
  "validation.purpose": "Please state what the document is for.",

  "status.submitted": "Submitted",
  "status.under_review": "Under review",
  "status.approved": "Approved",
  "status.ready_for_pickup": "Ready for pickup",
  "status.rejected": "Not approved",
  "statusDesc.submitted": "We received your request.",
  "statusDesc.under_review": "Barangay staff are reviewing your request.",
  "statusDesc.approved": "Your request was approved.",
  "statusDesc.ready_for_pickup":
    "You can now pick up your document at the barangay hall.",
  "statusDesc.rejected": "Your request was not approved. See the comment.",
  "timeline.aria": "Request timeline",

  "track.title": "Track your request",
  "track.subtitle":
    "Enter the reference number you received after making a request to see its status.",
  "track.label": "Reference number",
  "track.hint":
    "You can find the reference number on screen after you submit your request.",
  "track.search": "Search",
  "track.searching": "Searching...",
  "track.error.empty": "Enter your reference number.",
  "track.error.notFound":
    "No request was found for that reference number. Check the spelling, for example BRG-123456-AB12.",

  "myreq.title": "My requests",
  "myreq.subtitle":
    "All requests you made while logged in. Select a request to see its timeline.",
  "myreq.loading": "Loading your requests...",
  "myreq.login.title": "Log in to see your requests",
  "myreq.login.body":
    "Requests you make while logged in are saved here, along with the status of each one.",
  "myreq.empty.title": "You have no requests yet",
  "myreq.empty.body":
    "When you make a request while logged in, it will appear here with its status. Requests you made before logging in will not appear here.",
  "myreq.submittedOn": "Submitted on {date}",
  "myreq.show": "View timeline",
  "myreq.hide": "Hide timeline",
  "myreq.timelineLoading": "Loading timeline...",
  "myreq.timelineError": "Could not load the timeline for this request.",

  "error.submitFailed":
    "Your request could not be submitted. Please try again later.",
  "error.statusFetch":
    "Could not get the status right now. Please try again later.",
  "error.myRequests": "Could not load your requests. Please try again later.",
} as const;

export const requestsFil: Record<keyof typeof requestsEn, string> = {
  "step.done": "(tapos na)",
  "step.current": "(kasalukuyang hakbang)",

  "request.title": "Mag-request ng dokumento",
  "request.subtitle":
    "Sundan lang ang mga hakbang. Hindi mo na kailangang pumunta sa barangay hall para mag-request.",
  "request.progress": "Progreso ng form",
  "request.step.document": "Dokumento",
  "request.step.details": "Detalye",
  "request.step.review": "Review",
  "request.step.submit": "Isumite",

  "request.doc.heading": "Anong dokumento ang kailangan mo?",
  "request.doc.hint": "Pumili ng isa.",
  "request.doc.requires": "Kailangan: {list}",
  "request.doc.fee": "Bayad: {fee}",

  "request.details.heading": "Ilagay ang iyong detalye",
  "request.details.hint":
    "Siguraduhing tama ang impormasyon. Ang may * ay kailangang sagutan.",
  "field.fullName": "Buong pangalan",
  "field.address": "Address",
  "field.mobile": "Mobile number",
  "field.mobileHint": "11 digits, nagsisimula sa 09.",
  "field.purpose": "Para saan ang dokumento?",
  "field.purposePlaceholder": "Halimbawa: Para sa aplikasyon sa trabaho",

  "request.review.heading": "Suriin ang iyong request",
  "request.review.hint": "Tingnan kung tama ang lahat bago isumite.",
  "review.document": "Dokumento",
  "review.fee": "Bayad",
  "review.name": "Pangalan",
  "review.address": "Address",
  "review.mobile": "Mobile number",
  "review.purpose": "Layunin",

  "btn.back": "Bumalik",
  "btn.next": "Susunod",
  "btn.submit": "Isumite",
  "btn.submitting": "Isinusumite...",

  "request.done.title": "Naisumite na ang request mo!",
  "request.done.reference": "Reference number:",
  "request.done.keep":
    "Itago ang reference number na ito para masubaybayan ang request mo.",
  "request.done.account": "Nakatala rin ito sa account mo.",
  "request.done.accountLink": "Tingnan sa Aking mga request",
  "request.done.track": "Subaybayan ang request",
  "request.done.new": "Gumawa ng bagong request",

  "validation.document": "Pumili ng dokumentong gusto mong i-request.",
  "validation.fullName": "Pakilagay ang buong pangalan mo.",
  "validation.address":
    "Kulang ang address mo. Pakilagay ang street at purok.",
  "validation.mobile":
    "Ilagay ang 11-digit na mobile number, halimbawa 09171234567.",
  "validation.purpose": "Pakilagay kung para saan ang dokumento.",

  "status.submitted": "Naisumite",
  "status.under_review": "Sinusuri",
  "status.approved": "Aprubado",
  "status.ready_for_pickup": "Handa na",
  "status.rejected": "Hindi naaprubahan",
  "statusDesc.submitted": "Natanggap na ang iyong request.",
  "statusDesc.under_review": "Sinusuri ng barangay staff ang iyong request.",
  "statusDesc.approved": "Naaprubahan ang iyong request.",
  "statusDesc.ready_for_pickup":
    "Pwede mo nang kunin ang dokumento sa barangay hall.",
  "statusDesc.rejected": "Hindi naaprubahan ang request. Tingnan ang komento.",
  "timeline.aria": "Timeline ng request",

  "track.title": "Subaybayan ang request",
  "track.subtitle":
    "Ilagay ang reference number na nakuha mo pagkatapos mag-request para makita ang status.",
  "track.label": "Reference number",
  "track.hint":
    "Makikita ang reference number sa screen pagkatapos mong isumite ang request.",
  "track.search": "Hanapin",
  "track.searching": "Hinahanap...",
  "track.error.empty": "Ilagay ang reference number mo.",
  "track.error.notFound":
    "Walang nahanap na request sa reference number na iyan. Tingnan kung tama ang pagkakasulat, halimbawa BRG-123456-AB12.",

  "myreq.title": "Aking mga request",
  "myreq.subtitle":
    "Lahat ng request na ginawa mo habang naka-login. Pindutin ang isang request para makita ang timeline nito.",
  "myreq.loading": "Kinukuha ang mga request mo...",
  "myreq.login.title": "Mag-login para makita ang mga request mo",
  "myreq.login.body":
    "Ang mga request na gagawin mo habang naka-login ay maitatala rito, kasama ang status ng bawat isa.",
  "myreq.empty.title": "Wala ka pang request",
  "myreq.empty.body":
    "Kapag nag-request ka habang naka-login, lalabas dito ang lahat ng request mo at ang status nila. Hindi lalabas dito ang mga request na ginawa mo bago ka nag-login.",
  "myreq.submittedOn": "Isinumite noong {date}",
  "myreq.show": "Tingnan ang timeline",
  "myreq.hide": "Itago ang timeline",
  "myreq.timelineLoading": "Kinukuha ang timeline...",
  "myreq.timelineError": "Hindi makuha ang timeline ng request na ito.",

  "error.submitFailed": "Hindi naisumite ang request. Subukan ulit mamaya.",
  "error.statusFetch": "Hindi makuha ang status ngayon. Subukan ulit mamaya.",
  "error.myRequests": "Hindi makuha ang mga request mo. Subukan ulit mamaya.",
};
