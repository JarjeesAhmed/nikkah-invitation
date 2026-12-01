/* ============================================================
   FALLBACK GUEST LIST

   The real guest list is the "Nikkah Guest List" Google Sheet
   (column A = slug, column B = name). The site reads that sheet
   every time someone opens their link.

   This file is only used if the sheet cannot be reached.
   ============================================================ */
window.GUESTS = {
  "hamid":  "Uncle Hamid & Family",
  "sara":   "Sara Khan",
  "office": "My Dear Colleagues",
};
