/* ALL WEDDING CONTENT LIVES HERE. Edit this file only.
   Leave a value as "" to hide it. */
window.INVITE = {
  /* Whose name comes first everywhere: ["groom", "bride"] or ["bride", "groom"] */
  nameOrder: ["groom", "bride"],

  /* Letters on the gold seal */
  monogram: ["S", "A"],

  groom: {
    short: "Shubham",
    full: "Shubham",
    relation: "सुपुत्र · Son of",
    parents: "Shri Govind Narayan Jangid & Smt. Sushila Devi",
    grandRelation: "सुपौत्र · Grandson of",
    grandparents: "Late Shri Ram Sahay Jangid & Late Smt. Ganga Devi",
    city: "",
    photo: "assets/img/groom.webp"
  },

  bride: {
    short: "Anjali",
    full: "Anjali",
    relation: "सुपुत्री · Daughter of",
    parents: "Shri Rajesh & Smt. Anju",
    grandRelation: "सुपौत्री · Granddaughter of",
    grandparents: "Late Shri Damodar Prasad Ji & Smt. Rampyari Devi",
    city: "",
    photo: "assets/img/bride.webp"
  },

  /* Opening screen and first screen */
  openingLine: "॥ श्री गणेशाय नमः ॥",
  shloka: [
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।",
    "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥"
  ],
  hostLine: "With the blessings of our elders",
  namesHindi: "शुभम संग अंजलि",
  date: "Thursday, 11 February 2027",
  dateHindi: "गुरुवार, 11 फरवरी 2027",
  venueShort: "Jaipur",

  /* Short line on the first invitation card */
  cardLine: "The Jangid family invites you to the wedding of",
  /* Small line above the names on the palace screen. */
  heroLine: "Together with their families",

  /* The countdown runs to this moment (India time) */
  countdownTarget: "2027-02-11T16:00:00+05:30",

  inviteHindi: "जांगिड़ परिवार आपको सपरिवार सादर आमंत्रित करता है",
  inviteLine: "The Jangid family joyfully invites you and your family to celebrate the wedding of",

  /* Blessing verse shown after the families */
  blessing: [
    "मङ्गलम् भगवान विष्णुः मङ्गलम् गरुडध्वजः।",
    "मङ्गलम् पुण्डरीकाक्षः मङ्गलाय तनो हरिः॥"
  ],
  message: "Two families, one new beginning. Your blessings will make it complete.",

  /* One block per day, with that day's functions in order.
     Set main: true on the one function to highlight. */
  days: [
    {
      date: "Tuesday, 9 February 2027",
      short: "Tue, 9 Feb",
      hindi: "मंगलवार, 9 फरवरी",
      venue: "Grand Valley Garden, Amer, Jaipur",
      map: "https://maps.app.goo.gl/3Ss4PJ3nQV3XJUnw8",
      functions: [
        { name: "Lagan Tika", hindi: "लग्न टीका", time: "3:00 PM", photo: "" },
        { name: "Reception", hindi: "प्रीतिभोज", time: "6:00 PM", photo: "" },
        { name: "Sangeet", hindi: "संगीत संध्या", time: "7:00 PM", photo: "" }
      ]
    },
    {
      date: "Thursday, 11 February 2027",
      short: "Thu, 11 Feb",
      hindi: "गुरुवार, 11 फरवरी",
      venue: "",
      map: "",
      functions: [
        { name: "Var Yatra", hindi: "बारात प्रस्थान", time: "1:00 PM", photo: "" },
        { name: "Saptapadi", hindi: "पाणिग्रहण संस्कार", time: "4:00 PM", photo: "", main: true }
      ]
    }
  ],

  /* The wedding ceremony section */
  vowsLine: "Thursday, 11 February · Phere at 4:00 PM",
  vows: [
    { hindi: "पहला वचन", english: "First vow", text: "To nourish and provide for each other." },
    { hindi: "दूसरा वचन", english: "Second vow", text: "To be each other's strength in every season." },
    { hindi: "तीसरा वचन", english: "Third vow", text: "To earn with honesty and share with generosity." },
    { hindi: "चौथा वचन", english: "Fourth vow", text: "To honour our elders and cherish our families." },
    { hindi: "पाँचवाँ वचन", english: "Fifth vow", text: "To raise our children with love and good values." },
    { hindi: "छठा वचन", english: "Sixth vow", text: "To care for each other's health and happiness." },
    { hindi: "सातवाँ वचन", english: "Seventh vow", text: "To stay true friends and companions for life." }
  ],

  venue: {
    noteHindi: "समारोह स्थल",
    note: "The venue · 9 February",
    name: "Grand Valley Garden",
    address: ["A-5, Kunda, Amer, Jaipur", "Rajasthan 302028"],
    map: "https://maps.app.goo.gl/3Ss4PJ3nQV3XJUnw8"
  },

  closing: {
    hindi: "आपकी उपस्थिति प्रार्थनीय है",
    english: "Your presence is our greatest blessing.",
    from: "With love, the Jangid family"
  },

  /* Optional helpline for guests. Leave both empty to hide. */
  contact: { name: "", phone: "" },

  images: {
    ganesha: "assets/img/ganesha.webp"
  },

  /* Optional: "assets/audio/music.mp3". Plays on loop from the guest's first tap. */
  music: "assets/audio/music.mp3",
  /* Seconds of silence at the start and end of the song file, skipped so the loop has no gap. */
  musicStart: 0.17,
  musicEndTrim: 0.92
};
