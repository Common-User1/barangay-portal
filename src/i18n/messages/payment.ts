// Mga salin para sa bayad, pickup, at release (WP-4).

export const paymentEn = {
  "pay.title": "Payment and pickup",
  "pay.fee": "Fee due: {fee}",
  "pay.free": "No payment needed. This document is free.",
  "pay.status.label": "Payment status",
  "pay.status.unpaid": "Unpaid",
  "pay.status.paid": "Paid",
  "pay.status.waived": "Waived",
  "pay.amount": "Amount received (PHP)",
  "pay.receipt": "Official receipt number",
  "pay.receipt.placeholder": "Example: 0012345",
  "pay.waiverReason": "Reason for the waiver",
  "pay.waiverReason.placeholder": "Example: Indigent resident",
  "pay.save": "Save payment",
  "pay.saved": "Payment saved.",
  "pay.summary.paid": "Paid {amount} · Receipt {receipt}",
  "pay.summary.waived": "Waived: {reason}",
  "pay.recordedBy": "Recorded by {name} on {date}",
  "pay.locked": "Payment can no longer be changed at this stage.",

  "pickup.title": "Pickup details",
  "pickup.date": "Pickup date",
  "pickup.note": "Note for the resident (time, what to bring)",
  "pickup.note.placeholder": "Example: 8 AM to 5 PM. Bring your original valid ID.",
  "pickup.save": "Save pickup details",
  "pickup.saved": "Pickup details saved.",
  "pickup.summary": "Pickup on {date}",
  "pickup.afterApproval": "Pickup details can be set after the request is approved.",

  "release.title": "Release the document",
  "release.hint": "Record who is claiming the document before handing it over.",
  "release.name": "Name of the person claiming",
  "release.type": "Claimed by",
  "release.type.resident": "The resident",
  "release.type.representative": "A representative",
  "release.idChecked": "I checked a valid ID of the person claiming",
  "release.note": "Note (for example, authorization letter received)",
  "release.confirm": "Confirm release",
  "release.done": "Released to {name} ({type}) on {date}. Released by {staff}.",
  "review.readyHint": "Use the Release the document panel to hand it over.",

  "validation.amount": "Enter the amount received.",
  "validation.receipt": "Enter the official receipt number.",
  "validation.waiverReason": "Enter the reason for the waiver.",
  "validation.pickupDate": "Choose a pickup date that is today or later.",
  "validation.claimantName": "Enter the name of the person claiming.",
  "validation.idChecked": "Confirm that you checked a valid ID.",

  "error.paymentRequired":
    "Record the payment (paid or waived) before marking it ready for pickup.",
  "error.pickupRequired":
    "Set the pickup date before marking it ready for pickup.",
  "error.paymentSave": "The payment could not be saved. Please try again.",
  "error.pickupSave": "The pickup details could not be saved. Please try again.",
  "error.releaseSave": "The release could not be recorded. Please try again.",

  "activity.event.payment_paid": "Payment recorded: paid",
  "activity.event.payment_waived": "Payment waived",
  "activity.event.payment_unpaid": "Payment marked as unpaid",
  "activity.event.pickup_set": "Pickup details set",

  "pickupinfo.title": "Payment and pickup",
  "pickupinfo.fee": "Fee: {fee}",
  "pickupinfo.payment": "Payment: {status}",
  "pickupinfo.date": "Pickup date: {date}",
  "pickupinfo.pending":
    "The pickup date will be posted here once your document is ready.",
  "pickupinfo.released": "Your document was released on {date}.",
} as const;

export const paymentFil: Record<keyof typeof paymentEn, string> = {
  "pay.title": "Bayad at pickup",
  "pay.fee": "Bayad: {fee}",
  "pay.free": "Walang kailangang bayaran. Libre ang dokumentong ito.",
  "pay.status.label": "Katayuan ng bayad",
  "pay.status.unpaid": "Hindi pa bayad",
  "pay.status.paid": "Bayad na",
  "pay.status.waived": "Hindi siningil",
  "pay.amount": "Halagang natanggap (PHP)",
  "pay.receipt": "Numero ng opisyal na resibo",
  "pay.receipt.placeholder": "Halimbawa: 0012345",
  "pay.waiverReason": "Dahilan ng hindi pagsingil",
  "pay.waiverReason.placeholder": "Halimbawa: Residenteng mahirap",
  "pay.save": "I-save ang bayad",
  "pay.saved": "Na-save ang bayad.",
  "pay.summary.paid": "Bayad na {amount} · Resibo {receipt}",
  "pay.summary.waived": "Hindi siningil: {reason}",
  "pay.recordedBy": "Itinala ni {name} noong {date}",
  "pay.locked": "Hindi na maaaring baguhin ang bayad sa yugtong ito.",

  "pickup.title": "Detalye ng pickup",
  "pickup.date": "Petsa ng pagkuha",
  "pickup.note": "Tala para sa residente (oras, mga dadalhin)",
  "pickup.note.placeholder":
    "Halimbawa: 8 AM hanggang 5 PM. Dalhin ang orihinal na valid ID.",
  "pickup.save": "I-save ang detalye ng pickup",
  "pickup.saved": "Na-save ang detalye ng pickup.",
  "pickup.summary": "Pickup sa {date}",
  "pickup.afterApproval":
    "Maitatakda ang detalye ng pickup pagkatapos maaprubahan ang request.",

  "release.title": "Ibigay ang dokumento",
  "release.hint": "Itala kung sino ang kumukuha bago ibigay ang dokumento.",
  "release.name": "Pangalan ng kumukuha",
  "release.type": "Kinuha ng",
  "release.type.resident": "Ang residente",
  "release.type.representative": "Isang kinatawan",
  "release.idChecked": "Sinuri ko ang valid ID ng kumukuha",
  "release.note": "Tala (halimbawa, natanggap ang authorization letter)",
  "release.confirm": "Kumpirmahin ang pagbibigay",
  "release.done":
    "Ibinigay kay {name} ({type}) noong {date}. Ibinigay ni {staff}.",
  "review.readyHint":
    "Gamitin ang panel na Ibigay ang dokumento para maibigay ito.",

  "validation.amount": "Ilagay ang halagang natanggap.",
  "validation.receipt": "Ilagay ang numero ng opisyal na resibo.",
  "validation.waiverReason": "Ilagay ang dahilan ng hindi pagsingil.",
  "validation.pickupDate": "Pumili ng petsa ng pickup na ngayon o mas huli pa.",
  "validation.claimantName": "Ilagay ang pangalan ng kumukuha.",
  "validation.idChecked": "Kumpirmahing sinuri mo ang valid ID.",

  "error.paymentRequired":
    "Itala muna ang bayad (bayad na o hindi siningil) bago markahang handa na.",
  "error.pickupRequired":
    "Itakda muna ang petsa ng pickup bago markahang handa na.",
  "error.paymentSave": "Hindi na-save ang bayad. Subukan ulit.",
  "error.pickupSave": "Hindi na-save ang detalye ng pickup. Subukan ulit.",
  "error.releaseSave": "Hindi naitala ang pagbibigay. Subukan ulit.",

  "activity.event.payment_paid": "Naitala ang bayad: bayad na",
  "activity.event.payment_waived": "Hindi siningil ang bayad",
  "activity.event.payment_unpaid": "Minarkahang hindi pa bayad",
  "activity.event.pickup_set": "Naitakda ang detalye ng pickup",

  "pickupinfo.title": "Bayad at pickup",
  "pickupinfo.fee": "Bayad: {fee}",
  "pickupinfo.payment": "Bayad: {status}",
  "pickupinfo.date": "Petsa ng pagkuha: {date}",
  "pickupinfo.pending":
    "Ilalagay rito ang petsa ng pagkuha kapag handa na ang dokumento mo.",
  "pickupinfo.released": "Naibigay ang dokumento mo noong {date}.",
};
