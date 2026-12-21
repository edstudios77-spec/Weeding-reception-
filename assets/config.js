/* ==========================================================================
   WEDDING DETAILS — edit this one file to change everything on the website.
   Keep the quotes and commas exactly as they are; only change the text.
   Anything left as "" is simply hidden on the site.
   ========================================================================== */
window.WEDDING = {
  couple: {
    partner1: "Victor",
    partner2: "Bernice",
    fullName1: "Victor Armah Attoh",
    fullName2: "Bernice Naa Yarley Mensah",
    monogram: "V & B",
    hashtag: "#VictorAndBernice"
  },

  // Used for the live countdown. Format: YYYY-MM-DDTHH:MM:SS (24-hour clock)
  dateTime: "2027-05-01T10:00:00Z",   // Accra time (GMT)
  dateShort: "01 · 05 · 2027",
  dateLong: "Saturday, 1 May 2027",
  city: "East Legon, Accra",

  /* Photos: file + which part of the photo to keep in view ("x% y%") */
  images: {
    hero:   { src: "assets/images/couple-2.jpg", pos: "56% 28%" },
    story1: { src: "assets/images/couple-1.jpg", pos: "50% 38%" },
    story2: { src: "assets/images/hero.jpg",     pos: "50% 30%" }
  },

  /* ---------------- Our story ----------------
     Chapters with empty text are hidden. Fill them in and they appear.   */
  story: {
    intro: "Some love stories are planned. Ours was definitely not planned.",
    title: "Our Love Story",
    /* Each chapter: text paragraphs + photos. layout: "polaroid" (default), "pair", "phone" (video-call screens) */
    chapters: [
      { title: "Not planned at all", when: "Chapter one",
        text: "Victor saw Bernice once — just once — and suddenly he couldn't focus again. But let's be honest, Bernice also saw Victor and pretended she didn't see him. Her smile was disturbing his peace, and his confidence was disturbing hers too.",
        photos: [ { src: "assets/images/couple-2.jpg", pos: "56% 30%", caption: "Officially meeting for the first time" } ] },

      { title: "The look", when: "Chapter two",
        text: "When he finally got the chance to talk to her, Bernice first gave him that look — the \u201cwhat do you want?\u201d look. Victor nearly ran away. But he stayed, he explained himself, he made her laugh small small. And then... Bernice said yes. And that yes changed everything.",
        photos: [ { src: "assets/images/couple-1.jpg", pos: "50% 35%", caption: "After our official first date" } ] },

      { title: "Just 5 more minutes", when: "Chapter three",
        text: "One conversation turned into many. Many conversations turned into laughter, long calls, and \u201cjust 5 more minutes\u201d that turned into hours. Victor would call just to hear her voice, and Bernice would pretend she was busy — but she was also waiting for his call.",
        layout: "phone",
        photos: [
          { src: "assets/story/late-night.jpg", caption: "The late night video calls — work in far away places" },
          { src: "assets/story/missing.jpg",    caption: "Missing him after a long time apart — his work, my school" },
          { src: "assets/story/good-luck.jpg",  caption: "A call to wish him good luck on his appointment" }
        ] },

      { title: "From hello to love", when: "Chapter four",
        text: "What started as a simple hello became friendship. What started as friendship became love. Victor became the person Bernice told everything to, and Bernice became Victor's peace — the same peace they both disturbed at the beginning.",
        layout: "dates",
        photos: [
          { src: "assets/story/fufu-victor.jpg",  pos: "50% 30%", caption: "After a fufu date", group: "fufu" },
          { src: "assets/story/fufu-bernice.jpg", pos: "50% 30%", caption: "", group: "fufu" },
          { src: "assets/story/shopping.jpg",     pos: "50% 40%", caption: "Burgers before a shopping date" },
          { src: "assets/story/birthday.jpg",     pos: "50% 40%", caption: "His birthday date — after a long day and my exam too" },
          { src: "assets/story/ice-cream.jpg",    pos: "50% 50%", caption: "After an ice cream date (this one was a video, so — our hands)" }
        ] },

      { title: "Again and again", when: "Chapter five",
        text: "They have laughed together, teased each other, and stood by each other through good days and difficult days. Through every small fight and every big smile, they chose each other again and again.",
        photos: [ { src: "assets/images/hero.jpg", pos: "50% 30%", caption: "Still choosing each other" } ] },

      { title: "A forever promise", when: "1 May 2027",
        text: "And now, what started as two people disturbing each other's peace has now become a forever promise.\n\nThe rest is history — a funny, beautiful history we are still writing, together.",
        photos: [] }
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
    venue: "Christian Service Church",
    address: "East Legon, Accra",
    mapQuery: "Christian Service Church, East Legon, Accra, Ghana",   // used for the map and "Get directions"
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
    mapQuery: "11 Oleander Street, East Legon, Accra, Ghana",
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

  rsvp: {
    deadline: "Kindly reserve your seat by 24 April 2027"
  },

  /* ---------------- Seat reservations & tables ----------------
     Guests reserve a seat on the website (/reserve). The couple then gives each
     guest a table on the admin page, and guests search their name on /table.  */
  seating: {
    closes: "2027-04-24T23:59:00Z",   // reservations close
    seatsPerTable: 10,
    tableCount: 20,                   // table cards to print (more are added automatically if needed)
    reservedTables: [1],              // never auto-filled (head table)
    maxGuests: 0,                     // guests can only reserve for themselves
    autoAssign: false,                // the couple arranges every table themselves on the admin page
    sides: ["Bride's family & friends", "Groom's family & friends", "Friends of both"]
  },
  tableNames: {
    1: "Head Table"
  },
  /* Guests with a fixed table, e.g. the head table: { name: "Ama Mensah", table: 1 } */
  guests: [],

  /* ---------------- Wedding details: people guests can call ----------------
     e.g. { name: "Aunty Naa", role: "Family coordinator", phone: "+233 24 000 0000" }   */
  contacts: [],

  /* ---------------- Style guide (what to wear) ----------------
     images: optional inspiration photos, e.g. ["assets/style/ladies-1.jpg"]               */
  styleGuide: {
    intro: "Come dressed to celebrate. We'd love to see our colours on you.",
    dressCode: "Elegant / formal",
    colours: [
      { name: "Lilac", hex: "#c9a8de" },
      { name: "Royal purple", hex: "#5d2e8c" },
      { name: "Blush pink", hex: "#f4c9d3" },
      { name: "Gold", hex: "#c5a25a" }
    ],
    sections: [
      { title: "For the ladies", quote: "It's giving wedding slay, don't disappoint!", text: "Gowns, kaba & slit, or a beautiful lace in any of our colours. Add a touch of gold.", images: [] },
      { title: "For the gentlemen", quote: "Sharp, clean and classy.", text: "Suits, agbada or a fine kaftan. A purple or gold accent (a tie, pocket square or cap) is perfect.", images: [] },
      { title: "For our beautiful mamas & rich aunties", quote: "Bring the glamour.", text: "Lace, kente or a stunning gown, finished with a fascinator or gele. Lilac, purple, blush or gold will look lovely.", images: [] }
    ]
  },

  /* ---------------- Meet the bridal party ----------------
     { name: "Ama Mensah", role: "Maid of honour", note: "The bride's sister", photo: "assets/party/ama.jpg" }
     The page appears in the menu once someone is added.                                  */
  bridalParty: [
    { name: "Beauty",     role: "Chief bridesmaid", note: "The bride's partner in crime and colleague", photo: "assets/party/beauty.jpg" },
    { name: "Stellina",   role: "Bridesmaid",       note: "The bride's favourite girl", photo: "assets/party/stellina.jpg" },
    { name: "Christabel", role: "Bridesmaid",       note: "The bride's favourite girl", photo: "assets/party/christabel.jpg" },
    { name: "Victoria",   role: "Bridesmaid",       note: "The bride's favourite girl", photo: "assets/party/victoria.jpg" },
    { name: "Stephanie",  role: "Bridesmaid",       note: "The bride's favourite girl", photo: "assets/party/stephanie.jpg" }
  ],

  /* ---------------- Reception menu ----------------
     { title: "Starters", items: [{ name: "Spring rolls", note: "" }] }
     The page appears in the menu once a section is added.                                */
  menu: [],

  /* ---------------- Accommodation for guests travelling in ----------------
     { name: "Hotel name", phone: "0XX XXX XXXX", price: "GH₵320 – 550 per night", note: "Highly recommended", mapQuery: "Hotel name, East Legon" }
     The page appears in the menu once a place is added.                                   */
  accommodation: [],

  headcountNote: "We've got a tight headcount for this celebration, though we're so grateful for your love.",

  photos: {
    intro: "Help us capture our day. Every picture you share goes straight to our private album."
  }
};
