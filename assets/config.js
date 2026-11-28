/* ==========================================================================
   WEDDING DETAILS — edit this one file to change everything on the website.
   Keep the quotes and commas exactly as they are; only change the text.
   Anything left as "" is simply hidden on the site.
   ========================================================================== */
window.WEDDING = {
  couple: {
    partner1: "Bernice",
    partner2: "Victor",
    fullName1: "Bernice Naa Yarley Mensah",
    fullName2: "Victor Armah Attoh",
    monogram: "B & V",
    hashtag: "#BerniceAndVictor"
  },

  // Used for the live countdown. Format: YYYY-MM-DDTHH:MM:SS (24-hour clock)
  dateTime: "2027-05-01T10:00:00",
  dateShort: "01 · 05 · 2027",
  dateLong: "Saturday, 1 May 2027",
  city: "East Legon, Accra",

  /* Photos: file + which part of the photo to keep in view ("x% y%") */
  images: {
    hero:   { src: "assets/images/hero.jpg",     pos: "50% 30%" },
    story1: { src: "assets/images/couple-1.jpg", pos: "50% 38%" },
    story2: { src: "assets/images/couple-2.jpg", pos: "55% 22%" }
  },

  /* ---------------- Our story ----------------
     Chapters with empty text are hidden. Fill them in and they appear.   */
  story: {
    intro: "Every love story is beautiful, but ours is our favourite.",
    chapters: [
      { title: "How we met",      when: "", text: "" },
      { title: "Falling in love", when: "", text: "" },
      { title: "The proposal",    when: "", text: "" }
    ]
  },

  /* ---------------- The wedding day at a glance ----------------
     icon can be: arrival, church, rings, glasses, dinner, cake, dance      */
  day: [
    { time: "", title: "Guest arrival", icon: "arrival" },
    { time: "", title: "Ceremony",      icon: "church" },
    { time: "", title: "Reception",     icon: "glasses" },
    { time: "", title: "Dinner",        icon: "dinner" },
    { time: "", title: "Cake cutting",  icon: "cake" },
    { time: "", title: "Party",         icon: "dance" }
  ],

  /* ---------------- Ceremony ---------------- */
  ceremony: {
    venue: "",                       // e.g. "Christ the King Church"
    address: "",
    mapUrl: "",
    time: "",
    dressCode: "",
    program: [
      { time: "", title: "Arrival of guests",            detail: "" },
      { time: "", title: "Processional",                 detail: "Entrance of the bridal party" },
      { time: "", title: "Opening prayer",               detail: "" },
      { time: "", title: "Praise & worship",             detail: "" },
      { time: "", title: "Scripture reading",            detail: "" },
      { time: "", title: "Sermon",                       detail: "" },
      { time: "", title: "Exchange of vows & rings",     detail: "" },
      { time: "", title: "Pronouncement",                detail: "" },
      { time: "", title: "Signing of the register",      detail: "" },
      { time: "", title: "Closing prayer & benediction", detail: "" },
      { time: "", title: "Recessional & photographs",    detail: "" }
    ]
  },

  /* ---------------- Reception ---------------- */
  reception: {
    venue: "11 Oleander Street",
    address: "East Legon, Accra",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=11+Oleander+Street+East+Legon+Accra",
    time: "",
    program: [
      { time: "", title: "Guests are seated",     detail: "Find your table on the seating page" },
      { time: "", title: "Grand entrance",        detail: "" },
      { time: "", title: "Opening prayer",        detail: "" },
      { time: "", title: "Welcome address",       detail: "" },
      { time: "", title: "Dinner is served",      detail: "" },
      { time: "", title: "Toast to the couple",   detail: "" },
      { time: "", title: "First dance",           detail: "" },
      { time: "", title: "Cutting of the cake",   detail: "" },
      { time: "", title: "Speeches & gifts",      detail: "" },
      { time: "", title: "Dancing",               detail: "" },
      { time: "", title: "Vote of thanks",        detail: "" }
    ],
    menu: []
  },

  /* ---------------- RSVP (Google Form) ----------------
     googleFormUrl: the full docs.google.com/forms link.
     responsesUrl:  the Google Sheet with the answers (shown on the admin page). */
  rsvp: {
    googleFormUrl: "",
    responsesUrl: "",
    deadline: "Kindly reply by 1 April 2027"
  },

  /* ---------------- Tables & guest list ----------------
     tableCount: how many table cards to print.
     guests: one line per guest, e.g. { name: "Ama Mensah", table: 3 }      */
  tableCount: 20,
  tableNames: {
    1: "Head Table"
  },
  guests: [],

  photos: {
    intro: "Help us capture our day. Every picture you share goes straight to our private album."
  }
};
