/* ==========================================================================
   WEDDING DETAILS — edit this one file to change everything on the website.
   Keep the quotes and commas exactly as they are; only change the text.
   ========================================================================== */
window.WEDDING = {
  couple: {
    partner1: "Bride",
    partner2: "Groom",
    monogram: "B & G",          // shown in script at the top of the day plan & footer
    hashtag: "#BrideAndGroom"
  },

  // Used for the live countdown. Format: YYYY-MM-DDTHH:MM:SS (24-hour clock)
  dateTime: "2026-12-12T10:00:00",
  dateShort: "12 · 12 · 2026",
  dateLong: "Saturday, 12 December 2026",

  /* ---------------- Photos ----------------
     Put your pictures in the assets/images folder with these names
     (or change the names here). Portrait photos look best.            */
  images: {
    hero:   "assets/images/hero.jpg",     // big opening photo
    story1: "assets/images/couple-1.jpg", // photo in the middle of the page
    story2: "assets/images/couple-2.jpg"  // photo above "Share the love"
  },

  /* ---------------- The wedding day at a glance ----------------
     icon can be: arrival, church, rings, glasses, dinner, cake, dance      */
  day: [
    { time: "9:30",  title: "Guest arrival", icon: "arrival" },
    { time: "10:00", title: "Ceremony",      icon: "church" },
    { time: "14:00", title: "Reception",     icon: "glasses" },
    { time: "15:00", title: "Dinner",        icon: "dinner" },
    { time: "16:15", title: "Cake",          icon: "cake" },
    { time: "17:00", title: "Party",         icon: "dance" }
  ],

  /* ---------------- Ceremony program outline ---------------- */
  ceremony: {
    venue: "St. Mary's Church",
    address: "123 Church Road, Your City",
    mapUrl: "https://maps.google.com/?q=St.+Mary's+Church",
    time: "10:00",
    dressCode: "Formal",
    program: [
      { time: "9:30",  title: "Arrival of guests",            detail: "Guests are seated" },
      { time: "10:00", title: "Processional",                 detail: "Entrance of the bridal party" },
      { time: "10:10", title: "Opening prayer & welcome",     detail: "Officiating minister" },
      { time: "10:20", title: "Praise & worship",             detail: "Choir" },
      { time: "10:35", title: "Bible reading",                detail: "Reader: Name here" },
      { time: "10:45", title: "Sermon",                       detail: "Officiating minister" },
      { time: "11:15", title: "Exchange of vows & rings",     detail: "" },
      { time: "11:30", title: "Pronouncement",                detail: "" },
      { time: "11:35", title: "Signing of the register",      detail: "Special song" },
      { time: "11:50", title: "Closing prayer & benediction", detail: "" },
      { time: "12:00", title: "Recessional & photographs",    detail: "Family and group photos outside" }
    ]
  },

  /* ---------------- Reception ---------------- */
  reception: {
    venue: "The Grand Hall",
    address: "45 Celebration Avenue, Your City",
    mapUrl: "https://maps.google.com/?q=The+Grand+Hall",
    time: "14:00",
    program: [
      { time: "14:00", title: "Guests are seated",          detail: "Find your table on the seating page" },
      { time: "14:30", title: "Grand entrance",             detail: "" },
      { time: "14:40", title: "Opening prayer",             detail: "" },
      { time: "14:45", title: "Welcome address",            detail: "Master of ceremonies" },
      { time: "15:00", title: "Dinner is served",           detail: "" },
      { time: "15:45", title: "Toast to the couple",        detail: "Best man & maid of honour" },
      { time: "16:00", title: "First dance",                detail: "" },
      { time: "16:15", title: "Cutting of the cake",        detail: "" },
      { time: "16:30", title: "Speeches & gifts",           detail: "" },
      { time: "17:00", title: "Dancing",                    detail: "" },
      { time: "18:30", title: "Vote of thanks",             detail: "Closing prayer" }
    ],
    menu: ["Welcome drinks", "Garden salad", "Chicken, beef or vegetarian", "Wedding cake"]
  },

  /* ---------------- RSVP (Google Form) ----------------
     Paste the full docs.google.com/forms link between the quotes.            */
  rsvp: {
    googleFormUrl: "",
    deadline: "Kindly reply by 30 November 2026"
  },

  /* ---------------- Guest list & tables ----------------
     One line per guest: { name: "Full Name", table: 1 }                      */
  tableNames: {
    1: "Head Table"
  },
  guests: [
    { name: "Bride",          table: 1 },
    { name: "Groom",          table: 1 },
    { name: "Best Man",       table: 1 },
    { name: "Maid of Honour", table: 1 },
    { name: "John Doe",       table: 2 },
    { name: "Jane Doe",       table: 2 },
    { name: "Ama Mensah",     table: 3 },
    { name: "Kofi Mensah",    table: 3 },
    { name: "Grace Smith",    table: 4 },
    { name: "David Smith",    table: 4 }
  ],

  photos: {
    intro: "Help us capture our day. Every picture you share goes straight to our private album."
  }
};
