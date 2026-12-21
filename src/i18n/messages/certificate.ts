// Mga salin para sa sertipiko, pag-verify, at panel ng staff (WP-5).

export const certificateEn = {
  "cert.republic": "Republic of the Philippines",
  "cert.office": "Office of the Punong Barangay",
  "cert.barangay": "Barangay {name}",
  "cert.toWhom": "TO WHOM IT MAY CONCERN:",
  "cert.body.clearance":
    "This is to certify that {name}, residing at {address}, is a resident of Barangay {barangay}, {municipality}, {province}. This clearance is issued upon the request of the above-named person for the purpose of: {purpose}.",
  "cert.body.residency":
    "This is to certify that {name} is a bona fide resident of {address}, Barangay {barangay}, {municipality}, {province}. This certification is issued upon request for the purpose of: {purpose}.",
  "cert.body.indigency":
    "This is to certify that {name}, residing at {address}, Barangay {barangay}, {municipality}, {province}, belongs to an indigent family in this barangay. This certification is issued upon request for the purpose of: {purpose}.",
  "cert.body.business":
    "This is to certify that {name} is granted this barangay business clearance for the business described as: {purpose}, located at {address}, within Barangay {barangay}, {municipality}, {province}.",
  "cert.issuedOn":
    "Issued on {date} at Barangay {barangay}, {municipality}, {province}.",
  "cert.captain": "Punong Barangay",
  "cert.reference": "Reference No.: {ref}",
  "cert.verify": "To verify this certificate, scan the QR code or open: {url}",
  "cert.seal": "Not valid without the official barangay seal.",
  "cert.revokedStamp": "REVOKED",

  "certview.back": "Back to the request",
  "certview.print": "Print / Save as PDF",
  "certview.loading": "Loading certificate...",
  "certview.notIssued.title": "No certificate yet",
  "certview.notIssued.body":
    "Issue the certificate from the request page first.",
  "certview.revokedNotice":
    "This certificate was revoked and must not be given out.",
  "certview.error": "Could not load the certificate. Please try again.",

  "certpanel.title": "Certificate",
  "certpanel.none": "No certificate has been issued yet.",
  "certpanel.issue": "Issue certificate",
  "certpanel.issuing": "Issuing...",
  "certpanel.issuedBy": "Issued on {date} by {name}",
  "certpanel.open": "Open certificate (print)",
  "certpanel.revoke": "Revoke certificate",
  "certpanel.revokeReason": "Reason for revoking",
  "certpanel.revokeConfirm": "Confirm revoke",
  "certpanel.revoked": "Revoked on {date} by {name}: {reason}",
  "certpanel.reasonRequired": "Enter the reason for revoking.",

  "verify.title": "Verify a certificate",
  "verify.subtitle": "Check that a certificate was really issued by the barangay.",
  "verify.loading": "Checking the certificate...",
  "verify.valid": "Valid certificate",
  "verify.revoked": "Revoked certificate",
  "verify.notFound": "Certificate not found",
  "verify.valid.note":
    "This certificate was issued by the barangay. Compare the details below with the document you were given. If they do not match, do not accept the document.",
  "verify.revoked.note": "This certificate is no longer valid. Do not accept it.",
  "verify.notFound.note":
    "We could not find a certificate that matches this link. Check that you scanned the QR code on the document, or ask the resident to contact the barangay hall.",
  "verify.row.document": "Document",
  "verify.row.holder": "Issued to",
  "verify.row.date": "Date issued",
  "verify.row.issuer": "Issued by",
  "verify.row.reference": "Reference number",
  "verify.revokedOn": "Revoked on {date}",
  "verify.error": "Could not check the certificate right now. Please try again.",

  "error.certificateRequired":
    "Issue the certificate before marking it ready for pickup.",
  "error.certificateIssue": "The certificate could not be issued. Please try again.",
  "error.certificateRevoke": "The certificate could not be revoked. Please try again.",
  "error.certificateRevoked":
    "This certificate was revoked and cannot be issued again.",

  "activity.event.certificate_issued": "Certificate issued",
  "activity.event.certificate_revoked": "Certificate revoked",
} as const;

export const certificateFil: Record<keyof typeof certificateEn, string> = {
  "cert.republic": "Republika ng Pilipinas",
  "cert.office": "Tanggapan ng Punong Barangay",
  "cert.barangay": "Barangay {name}",
  "cert.toWhom": "SA KINAUUKULAN:",
  "cert.body.clearance":
    "Pinatutunayan na si {name}, naninirahan sa {address}, ay residente ng Barangay {barangay}, {municipality}, {province}. Inilalabas ang clearance na ito sa kahilingan ng nabanggit na tao para sa layuning: {purpose}.",
  "cert.body.residency":
    "Pinatutunayan na si {name} ay tunay na residente ng {address}, Barangay {barangay}, {municipality}, {province}. Inilalabas ang sertipikasyong ito sa kahilingan para sa layuning: {purpose}.",
  "cert.body.indigency":
    "Pinatutunayan na si {name}, naninirahan sa {address}, Barangay {barangay}, {municipality}, {province}, ay kabilang sa pamilyang mahirap sa barangay na ito. Inilalabas ang sertipikasyong ito sa kahilingan para sa layuning: {purpose}.",
  "cert.body.business":
    "Pinatutunayan na si {name} ay pinagkakalooban ng business clearance na ito ng barangay para sa negosyong inilarawan bilang: {purpose}, na matatagpuan sa {address}, sa loob ng Barangay {barangay}, {municipality}, {province}.",
  "cert.issuedOn":
    "Inilabas noong {date} sa Barangay {barangay}, {municipality}, {province}.",
  "cert.captain": "Punong Barangay",
  "cert.reference": "Reference No.: {ref}",
  "cert.verify":
    "Para i-verify ang sertipikong ito, i-scan ang QR code o buksan ang: {url}",
  "cert.seal": "Hindi balido kung walang opisyal na selyo ng barangay.",
  "cert.revokedStamp": "BINAWI",

  "certview.back": "Bumalik sa request",
  "certview.print": "I-print / I-save bilang PDF",
  "certview.loading": "Kinukuha ang sertipiko...",
  "certview.notIssued.title": "Wala pang sertipiko",
  "certview.notIssued.body":
    "Mag-isyu muna ng sertipiko sa pahina ng request.",
  "certview.revokedNotice":
    "Binawi ang sertipikong ito at hindi dapat ibigay.",
  "certview.error": "Hindi makuha ang sertipiko. Subukan ulit.",

  "certpanel.title": "Sertipiko",
  "certpanel.none": "Wala pang naisyung sertipiko.",
  "certpanel.issue": "Mag-isyu ng sertipiko",
  "certpanel.issuing": "Nag-iisyu...",
  "certpanel.issuedBy": "Inisyu noong {date} ni {name}",
  "certpanel.open": "Buksan ang sertipiko (i-print)",
  "certpanel.revoke": "Bawiin ang sertipiko",
  "certpanel.revokeReason": "Dahilan ng pagbawi",
  "certpanel.revokeConfirm": "Kumpirmahin ang pagbawi",
  "certpanel.revoked": "Binawi noong {date} ni {name}: {reason}",
  "certpanel.reasonRequired": "Ilagay ang dahilan ng pagbawi.",

  "verify.title": "I-verify ang sertipiko",
  "verify.subtitle":
    "Tingnan kung talagang inilabas ng barangay ang sertipiko.",
  "verify.loading": "Sinusuri ang sertipiko...",
  "verify.valid": "Balidong sertipiko",
  "verify.revoked": "Binawing sertipiko",
  "verify.notFound": "Walang nahanap na sertipiko",
  "verify.valid.note":
    "Inilabas ng barangay ang sertipikong ito. Ihambing ang mga detalye sa ibaba sa dokumentong ibinigay sa iyo. Kung hindi magkatugma, huwag tanggapin ang dokumento.",
  "verify.revoked.note":
    "Hindi na balido ang sertipikong ito. Huwag itong tanggapin.",
  "verify.notFound.note":
    "Walang nahanap na sertipikong tugma sa link na ito. Tiyaking na-scan mo ang QR code sa dokumento, o hilingin sa residente na makipag-ugnayan sa barangay hall.",
  "verify.row.document": "Dokumento",
  "verify.row.holder": "Inilabas para kay",
  "verify.row.date": "Petsa ng paglabas",
  "verify.row.issuer": "Inilabas ng",
  "verify.row.reference": "Reference number",
  "verify.revokedOn": "Binawi noong {date}",
  "verify.error":
    "Hindi masuri ang sertipiko ngayon. Subukan ulit mamaya.",

  "error.certificateRequired":
    "Mag-isyu muna ng sertipiko bago markahang handa na para kunin.",
  "error.certificateIssue": "Hindi nai-isyu ang sertipiko. Subukan ulit.",
  "error.certificateRevoke": "Hindi nabawi ang sertipiko. Subukan ulit.",
  "error.certificateRevoked":
    "Binawi ang sertipikong ito at hindi na maaaring i-isyu ulit.",

  "activity.event.certificate_issued": "Na-isyu ang sertipiko",
  "activity.event.certificate_revoked": "Binawi ang sertipiko",
};
