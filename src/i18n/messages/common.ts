// Mga salin na ginagamit sa buong site: nabigasyon, footer, landing page, at mga pahina ng error.
// Ang `commonFil` ay dapat may parehong mga susi ng `commonEn` (sinusuri ng TypeScript).

export const commonEn = {
  "brand.name": "Barangay Portal",

  "common.loading": "Please wait...",
  "common.retry": "Try again",
  "common.backHome": "Back to the home page",
  "common.requestDocument": "Request a document",
  "common.trackRequest": "Track a request",
  "common.cancel": "Cancel",
  "common.free": "Free",
  "common.fee": "Fee",
  "common.required": "(required)",
  "common.referenceLine": "Reference number: {ref}",
  "error.generic": "Something went wrong. Please try again.",

  "skip.main": "Skip to content",

  "nav.main": "Main menu",
  "nav.request": "Request",
  "nav.track": "Track",
  "nav.myRequests": "My requests",
  "nav.admin": "Admin",
  "nav.login": "Log in",
  "nav.register": "Create account",
  "nav.logout": "Log out",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",

  "pref.language": "Language",
  "pref.english": "English",
  "pref.filipino": "Filipino",

  "footer.text": "© 2026 Barangay Services Portal. A portfolio project.",

  "home.hero.title": "Barangay services, now online.",
  "home.hero.subtitle":
    "Request clearances and certificates without queuing at the barangay hall. Easy, fast, and you can track the status.",
  "home.announcements.title": "Barangay announcements",
  "home.announcements.loading": "Loading announcements...",
  "home.how.title": "How it works",
  "home.how.step": "Step {n}",
  "home.how.1.title": "Choose a document",
  "home.how.1.desc": "Pick the certificate or clearance you need.",
  "home.how.2.title": "Fill in your details",
  "home.how.2.desc": "Enter your name, address, and purpose in a short form.",
  "home.how.3.title": "Wait for updates",
  "home.how.3.desc": "Track your request until it is ready for pickup.",
  "home.docs.title": "Available documents",

  "doc.clearance.description": "For employment, school, or other official use.",
  "doc.clearance.requirements": "Valid ID, Proof of address",
  "doc.residency.description": "Proof that you live in the barangay.",
  "doc.residency.requirements": "Valid ID",
  "doc.indigency.description": "For financial aid, medical, or scholarship purposes.",
  "doc.indigency.requirements": "Valid ID",
  "doc.business.description": "For opening or renewing a business.",
  "doc.business.requirements":
    "Valid ID, DTI registration, Photo of the business",

  "notFound.title": "Page not found",
  "notFound.body":
    "The link may be wrong or the page may have moved. Go back to the home page or request a document.",
  "errorPage.title": "Something went wrong",
  "errorPage.body":
    "We could not load this page right now. Try again, or go back to the home page.",
} as const;

export const commonFil: Record<keyof typeof commonEn, string> = {
  "brand.name": "Barangay Portal",

  "common.loading": "Sandali lang...",
  "common.retry": "Subukan ulit",
  "common.backHome": "Bumalik sa unang pahina",
  "common.requestDocument": "Mag-request ng dokumento",
  "common.trackRequest": "Subaybayan ang request",
  "common.cancel": "Kanselahin",
  "common.free": "Libre",
  "common.fee": "Bayad",
  "common.required": "(kailangan)",
  "common.referenceLine": "Reference number: {ref}",
  "error.generic": "May nangyaring problema. Subukan ulit.",

  "skip.main": "Lumaktaw sa nilalaman",

  "nav.main": "Pangunahing menu",
  "nav.request": "Mag-request",
  "nav.track": "Subaybayan",
  "nav.myRequests": "Aking mga request",
  "nav.admin": "Admin",
  "nav.login": "Mag-login",
  "nav.register": "Gumawa ng account",
  "nav.logout": "Mag-logout",
  "nav.openMenu": "Buksan ang menu",
  "nav.closeMenu": "Isara ang menu",

  "pref.language": "Wika",
  "pref.english": "English",
  "pref.filipino": "Filipino",

  "footer.text": "© 2026 Barangay Services Portal. Proyekto para sa portfolio.",

  "home.hero.title": "Mga serbisyo ng barangay, online na.",
  "home.hero.subtitle":
    "Mag-request ng clearance at mga sertipiko nang hindi na pumipila sa barangay hall. Madali, mabilis, at masusubaybayan mo ang status.",
  "home.announcements.title": "Mga abiso ng barangay",
  "home.announcements.loading": "Kinukuha ang mga abiso...",
  "home.how.title": "Paano ito gumagana",
  "home.how.step": "Hakbang {n}",
  "home.how.1.title": "Pumili ng dokumento",
  "home.how.1.desc": "Piliin kung anong sertipiko o clearance ang kailangan mo.",
  "home.how.2.title": "Punan ang detalye",
  "home.how.2.desc": "Ilagay ang pangalan, address, at layunin sa maikling form.",
  "home.how.3.title": "Hintayin ang update",
  "home.how.3.desc":
    "Subaybayan ang status ng request mo hanggang handa na itong kunin.",
  "home.docs.title": "Mga available na dokumento",

  "doc.clearance.description":
    "Para sa trabaho, pag-aaral, o iba pang opisyal na gamit.",
  "doc.clearance.requirements": "Valid ID, Patunay ng address",
  "doc.residency.description": "Patunay na nakatira ka sa barangay.",
  "doc.residency.requirements": "Valid ID",
  "doc.indigency.description": "Para sa tulong pinansyal, medikal, o scholarship.",
  "doc.indigency.requirements": "Valid ID",
  "doc.business.description": "Para sa pagbubukas o pag-renew ng negosyo.",
  "doc.business.requirements": "Valid ID, DTI registration, Larawan ng negosyo",

  "notFound.title": "Hindi mahanap ang pahina",
  "notFound.body":
    "Maaaring mali ang link o inilipat na ang pahinang hinahanap mo. Bumalik sa unang pahina o mag-request ng dokumento.",
  "errorPage.title": "May nangyaring problema",
  "errorPage.body":
    "Hindi namin ma-load ang pahinang ito ngayon. Subukan ulit, o bumalik sa unang pahina.",
};
