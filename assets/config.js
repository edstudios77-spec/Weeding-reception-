/* ==========================================================================
   WEDDING DETAILS — edit this one file to change everything on the website.
   Keep the quotes and commas exactly as they are; only change the text.
   ========================================================================== */
window.WEDDING = {
  couple: {
    partner1: "Partner One",
    partner2: "Partner Two",
    hashtag: "#OurWeddingDay"
  },

  date: "Saturday, 12 December 2026",
  welcome:
    "We are so glad you are here to celebrate with us. Use this page to follow the program, find your seat, and share your photos of the day.",

  /* ---------------- Ceremony program outline ---------------- */
  ceremony: {
    venue: "St. Mary's Church",
    address: "123 Church Road, Your City",
    mapUrl: "https://maps.google.com/?q=St.+Mary's+Church",
    time: "10:00 AM",
    dressCode: "Formal",
    program: [
      { time: "9:30 AM",  title: "Arrival of guests",           detail: "Guests are seated" },
      { time: "10:00 AM", title: "Processional",                detail: "Entrance of the bridal party" },
      { time: "10:10 AM", title: "Opening prayer & welcome",    detail: "Officiating minister" },
      { time: "10:20 AM", title: "Hymn / Praise & worship",     detail: "Choir" },
      { time: "10:35 AM", title: "Bible reading",               detail: "Reader: Name here" },
      { time: "10:45 AM", title: "Sermon",                      detail: "Officiating minister" },
      { time: "11:15 AM", title: "Exchange of vows & rings",    detail: "" },
      { time: "11:30 AM", title: "Pronouncement & the kiss",    detail: "" },
      { time: "11:35 AM", title: "Signing of the register",     detail: "Special song" },
      { time: "11:50 AM", title: "Closing prayer & benediction", detail: "" },
      { time: "12:00 PM", title: "Recessional & photographs",   detail: "Family and group photos outside" }
    ]
  },

  /* ---------------- Reception ---------------- */
  reception: {
    venue: "The Grand Hall",
    address: "45 Celebration Avenue, Your City",
    mapUrl: "https://maps.google.com/?q=The+Grand+Hall",
    time: "2:00 PM",
    program: [
      { time: "2:00 PM", title: "Guests arrive & are seated",  detail: "Please find your table on the Seating page" },
      { time: "2:30 PM", title: "Grand entrance of the couple", detail: "" },
      { time: "2:40 PM", title: "Opening prayer",              detail: "" },
      { time: "2:45 PM", title: "Welcome address",             detail: "MC" },
      { time: "3:00 PM", title: "Lunch is served",             detail: "" },
      { time: "3:45 PM", title: "Toast to the couple",         detail: "Best man & maid of honour" },
      { time: "4:00 PM", title: "First dance",                 detail: "" },
      { time: "4:15 PM", title: "Cutting of the cake",         detail: "" },
      { time: "4:30 PM", title: "Speeches & gifts",            detail: "" },
      { time: "5:00 PM", title: "Dancing",                     detail: "Everyone to the dance floor!" },
      { time: "6:30 PM", title: "Vote of thanks & closing prayer", detail: "" }
    ],
    menu: ["Welcome drinks", "Starter: Garden salad", "Main: Choice of chicken, beef or vegetarian", "Dessert: Wedding cake"]
  },

  /* ---------------- RSVP (Google Form) ----------------
     1. Create your Google Form (see README for the questions to add).
     2. Click Send → the link icon (<>) and copy the link.
     3. Paste it between the quotes below.                                    */
  rsvp: {
    googleFormUrl: "",
    deadline: "Please reply by 30 November 2026"
  },

  /* ---------------- Guest list & tables ----------------
     Add one line per guest: { name: "Full Name", table: 1 }
     Optional: give tables names in tableNames.                               */
  tableNames: {
    1: "Head Table"
  },
  guests: [
    { name: "Partner One",   table: 1 },
    { name: "Partner Two",   table: 1 },
    { name: "Best Man",      table: 1 },
    { name: "Maid of Honour", table: 1 },
    { name: "John Doe",      table: 2 },
    { name: "Jane Doe",      table: 2 },
    { name: "Ama Mensah",    table: 3 },
    { name: "Kofi Mensah",   table: 3 },
    { name: "Grace Smith",   table: 4 },
    { name: "David Smith",   table: 4 }
  ],

  /* ---------------- Photo sharing ---------------- */
  photos: {
    intro: "Took a lovely picture? Share it with us! Every photo goes straight to the couple's private album."
  }
};
