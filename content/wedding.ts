// Everything a guest reads lives in this one file.
// Lines marked SAMPLE are stand-ins — replace them with the real details.

export const wedding = {
  groom: "Ajay",
  bride: "Teju",

  // Shown in Telugu at the very top, the way a printed card opens.
  invocation: "శ్రీరస్తు  శుభమస్తు  అవిఘ్నమస్తు",

  // The wedding moment, in Indian time. The countdown runs to this.
  muhurtham: "2026-12-10T20:34:00+05:30",
  muhurthamTime: "8:34 pm",
  dateLine: "Thursday, the 10th of December 2026",
  city: "Veeravasaram, Andhra Pradesh",

  // How the two families are named on the invitation. Add parents' names here if you wish.
  hosts: {
    groomSide: "The Kudipudi family",
    brideSide: "The Bokka family",
  },

  invitation: [
    "With the blessings of our elders and the grace of the Almighty, our families invite you to the wedding of",
    "Come as you are, stay as long as you can, and bless them as they take their seven steps.",
  ],

  // One entry per ceremony, in the order they happen.
  // "time" and "where" are left empty until they are decided; fill them in and they appear.
  events: [
    {
      te: "సంగీత్",
      name: "Sangeet",
      when: "Tuesday 8 December",
      time: "7:00\u00a0pm",
      where: "",
      note: "An evening of music and dancing from both families.",
    },
    {
      te: "పసుపు",
      name: "Haldi",
      when: "Wednesday 9 December",
      time: "6:00\u00a0am",
      where: "",
      note: "Turmeric, marigolds and a lot of laughing. The theme is baby pink, so please come dressed in it.",
    },
    {
      te: "పెళ్లికూతురు · పెళ్లికొడుకు",
      name: "Adorning the Bride & Groom",
      when: "Thursday 10 December",
      time: "4:30\u00a0am",
      where: "",
      note: "Before dawn, the bride and the groom are blessed and made ready for the wedding.",
    },
    {
      te: "వివాహం",
      name: "The wedding",
      when: "Thursday 10 December",
      time: "8:34\u00a0pm",
      where: "Tulasi Convention, Veeravasaram",
      note: "The muhurtham, and your blessings.",
    },
  ],

  venue: {
    name: "Tulasi Convention",
    address: "Veeravasaram, West Godavari district, Andhra Pradesh",
    // A Google Maps search for the hall. Swap in the hall's exact "Share" link once you have it.
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tulasi+Convention+Veeravasaram",
  },

  // For guests coming by train or bus: each family's home town and the towns to travel to.
  // Every town gets two map links on the site, one to its railway station and one to its bus stand.
  travel: [
    { home: "Penugonda", whose: "the groom's home", towns: ["Tanuku", "Palakollu"] },
    { home: "Bhimavaram", whose: "the bride's home", towns: ["Bhimavaram"] },
  ],

  // Where RSVPs are saved: the web-app URL of the Google Sheet script (see RSVP-SHEET.md).
  // While this is empty, the form falls back to opening WhatsApp instead.
  rsvpSheetUrl: "https://script.google.com/macros/s/AKfycbyzke8rq2O0tXsZKB5DLxIHPnRoQaM0gOOYPrIHa27RTtr_KBmmmxA-mSxEtPjSbrHiCg/exec",

  // SAMPLE — WhatsApp number used only as the fallback: country code + number, digits only.
  rsvpWhatsApp: "910000000000",
};

export type Wedding = typeof wedding;
