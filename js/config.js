/* ==========================================================================
   EDIT THIS FILE to change anything on the site: text, dates, photos, places.
   Everything is plain JavaScript. Keep the quotes and commas.
   To hide a scene, empty its content: for example  wishes: [],
   ========================================================================== */
window.SITE = {
  /* ---------- Names ---------- */
  herName: "LOKKHI",
  fromName: "YOUR BIG BABY",
  age: 27,

  /* ---------- Unlock / countdown ----------
     The "Open my gift" button stays locked until this moment (Bangladesh time, UTC+6).
     To preview the whole site before the date, set lockUntilUnlock to false
     (or open the site with  #preview  at the end of the address). */
  unlockAt: "2027-01-10T00:00:00+06:00",
  lockUntilUnlock: true,
  heroDateLabel: "JANUARY 10",

  /* ---------- Welcome screen ----------
     Shown first. Browsers allow sound only after a tap, so this tap starts the birthday tune.
     To skip this screen, use  welcome: {},  */
  welcome: {
    title: "LOKKHI,",
    line: "Got a little something just for you. 💌",
    button: "Tap to begin",
  },

  /* ---------- Intro screen ---------- */
  hero: {
    script: "for being so <em>amazing</em>",
    line: "YOUR BIG BABY threw a little party just for you.",
  },

  /* ---------- Photos ----------
     Put your pictures in  assets/memories/  and use the same file names here.
     Any file that is missing shows a soft placeholder instead, so nothing breaks. */
  photos: {
    hero: [
      "assets/memories/hero-1.jpeg",
      "assets/memories/hero-2.jpeg",
      "assets/memories/hero-3.jpeg",
      "assets/memories/hero-4.jpeg",
    ],
    letter: "assets/memories/letter.jpg",
    story: [
      "assets/memories/story-1.2.jpg",
      "assets/memories/story-2.1.jpeg",
      "assets/memories/story-2.2.jpeg",
      "assets/memories/story-1.1.jpg",
    ],
    booth: [
      "assets/memories/booth-1.jpg",
      "assets/memories/booth-2.jpg",
      "assets/memories/booth-3.jpg",
      "assets/memories/booth-4.jpg",
      "assets/memories/booth-5.jpeg",
      "assets/memories/booth-6.jpeg",
      "assets/memories/booth-7.jpeg",
      "assets/memories/booth-8.jpg",
      "assets/memories/booth-9.jpeg",
      "assets/memories/booth-10.jpeg",
      "assets/memories/booth-11.jpg",
      "assets/memories/booth-12.jpeg",
    ],
  },
  boothStamp: "Fav Forever", // small date printed under every photo strip

  /* ---------- Your own 3D pictures (optional) ----------
     Put transparent PNG or WEBP files in  assets/3d/  and list their names here, for example ["cake.png", "jar.webp"].
     Names: cake, jar, booth, map, turntable, gifts, balloons, logo. Leave it empty to keep the built-in drawings. */
  art3d: [],

  /* ---------- Scene 1: The letter ---------- */
  letter: {
    greeting: "Dear LOKKHI,",
    paragraphs: [
      "আজকে তোমার birthday 🎂❤️!",
      "বুঝছো, অনেককিছু লিখতে চাইসিলাম, কিন্তু প্রত্যেকবার মনে হয়সে, আমার মনের কথাগুলো ঠিকভাবে প্রকাশ করতে পারতেসি না। তাই খুব বেশি কিছু না বলে, শর্টকাটে কিছু কথা বলতেসি 🥹।",
      "তুমি যে আমার জীবনে আছো, এটা আমার কাছে সত্যিই অনেক কিছু। কারণ আমি বুঝে গেছি তুমি ছাড়া আমাকে আর কেউ সামলাতে পারবে নাহ 🙈। হয়তো প্রতিদিন সেটা তোমাকে বলা হয় না, কিন্তু তোমার presence আমার কাছে কতটা ইম্পর্ট্যান্ট, সেটা তুমি হয়তো জানোই না।",
      "আমি জানি, সারাদিন ডিউটি করে এসে তোমার পড়াশোনা, ড্রিম আবার আমার ডেইলি প্যারা, জীবনের এতসব দায়িত্ব সামলানো এতটাও সহজ না। তারপরেও তোমাকে প্রতিনিয়ত চেষ্টা করতে দেখি আমাকে টাইম দেয়ার। তোমার এই পরিশ্রম, ধৈর্য আর আমার প্রতি তোমার কেয়ারনেস সত্যিই আমাকে ইমপ্রেস করে 🥹।",
      "আমি জানি, আমাদের মাঝে সবসময় সবকিছু ঠিকঠাক হয় না। আমারও অনেক লিমিটেশনস আছে। তবুও একটা কথা বলতে চাই, তোমার ভালো-মন্দ, ব্যস্ততা কিংবা কঠিন সময়গুলোতে পাশে থাকার চেষ্টা আমি কখনো ছাড়তে চাই না 🫂।",
      "তোমার আগামী দিনগুলো খুব সুন্দর হোক (অবশ্যই আমার সাথে)। নিজের সব স্বপ্নগুলো পূরণ করো, নিজের যত্ন নিও আর আমাকেও তোমার জীবনের একটা পার্ট হিসেবে সারাজীবন তোমার আরো ভালো করে কেয়ার করার সুযোগ দিও আমার লক্ষ্মী 🎀।",
      "Happy birthday, My LOVE!! 💖😘",
    ],
    signature: "With love, \nYOUR BIG BABY",
  },

  /* ---------- Scene 2: What I love about you (claw machine) ----------
     Add or remove lines freely. The machine always has one prize per line. */
  reasons: [
    "তোমার হাসি, বিশেষ করে দাঁত দেখানো সেই মিষ্টি হাসিটা। মাশাল্লাহ মাশাল্লাহ! ❤️ 🔥",
    "The way you care about me, making sure I eat on time and reach home safely. 🫶🏻",
    'And that sweet little wish, \n"Shabdhane jeo, Fee Amanillah." 🥰',
    "Your random, cute anger for absolutely no reason. 😂",
    "The efforts you make for me and how you still manage to give me your time even when you're tired. 😌",
    "The way you gently point out my mistakes, helping me understand the right from wrong, and making me a better person. 🥹",
  ],

  /* ---------- Scene 3: Our story (book) ----------
     Each entry in "chapters" is one page on a phone and a two-page spread (pictures + text) on a computer.
       title, text     the heading and the words
       photos: [...]   1, 2 or 3 pictures; the layout is automatic, more than 3 are ignored
       caption: "..."  a line under the last picture, or captions: ["...", "..."], one per picture
       drop: true      a large first letter, or put it in the text yourself: "[drop]B[/drop]analata"
       sticker         "gifts", "balloons" or "cake", shown on phones
       end: "..."      a closing line
       map: true       the small map drawing */
  story: {
    chapters: [
      {
        title: "Chapter I",
        drop: true,
        sticker: "gifts",
        photos: [
          "assets/memories/story-1.1.jpg",
          "assets/memories/story-1.2.jpg",
        ],
        text: "Everything began right here, our very first date at Rio Coffee. The moment I saw you and heard you speak, I found myself falling in love with you, quietly, in my heart. The flower you gave me was the very first flower I had ever received as a gift from someone, and yeah it'll always hold a special place in my heart for a lifetime. Although we didn’t take any pictures on our first date, I came home and took this one just to preserve that beautiful memory. ❤️",
      },
      {
        title: "Chapter II",
        drop: true,
        sticker: "balloons",
        photos: [
          "assets/memories/story-2.2.jpeg",
          "assets/memories/story-2.1.jpeg",
        ],
        text: "9th March 2026 - our second date at Barcode, 2 no gate. I finally gathered the courage to hold your warm hands and place mine in your soft ones for the very first time, even though you put in quite a bit of effort to help me overcome my shyness. And then, we had another coffee date together. 💗",
      },
      {
        title: "Chapter III",
        // drop: true,
        sticker: "cake",
        photos: ["assets/memories/story-3.jpg"],
        text: "[drop]১৮[/drop]ই মার্চ রমজানে আম্মুকে মসজিদে সুরা তারাবি পড়তে যাচ্ছি বলে বাসা থেকে বের হয়ে তোমার সঙ্গে আমাদের ৩নং ডেট করতে চলে গেলাম প্রবর্তকের মোড়ে। তারপর তোমার প্রিয় মালাই চা খাওয়ার পর তোমাকে বিদায় দিয়ে বাসায় ফিরে আম্মুর চোখ এড়িয়ে লুকিয়ে লুকিয়ে তারাবিও পড়ে ফেললাম। 🙈❤️",
      },
      {
        title: "Chapter IV",
        // drop: true,
        sticker: "gifts",
        photos: ["assets/memories/story-4.jpg"],
        text: "[drop]B[/drop]analata Express, our very first movie date! We enjoyed watching it together during Eid, and you treated me at Terracotta afterwards as a little thank-you for showing you the movie. 🥰❤️",
      },
      {
        title: "Chapter V - Eternal Love",
        sticker: "balloons",
        photos: [
          "assets/memories/story-5.1.jpg",
          "assets/memories/story-5.2.jpg",
          "assets/memories/story-5.3.jpeg",
        ],
        text: "Some memories are too precious to put into words, and ours are endless. No matter how many pages I fill, our memories will never be enough. You'll always remain an eternal part of my life, and some stories are simply meant to last forever. ❤️♾️",
        captions: ["Fingertip Love 🫶🏻", "Perfect Pair", "Holding Forever"],
        map: true,
        end: "To be continued… ♥",
      },
    ],
  },

  /* ---------- Scene 4: Wishes ---------- */
  wishes: [
    "I wish you endless happiness and countless reasons to smile.",
    "I wish you success in everything you're working so hard for.",
    "I wish all your dreams, big and small, come true.",
    "I wish you always find the strength to get through your toughest days.",
  ],

  /* ---------- Scene 6: Our places (dynamic map) ----------
     Add 5 to 10 places in Chattogram. lat/lng: right-click a spot in Google Maps and click the numbers.
     The coordinates below are APPROXIMATE EXAMPLES. Replace them with your real places.
     photo is optional: put the file in assets/memories/ . */
  places: [
    {
      name: "Rio Coffee Corner",
      lat: 22.3589,
      lng: 91.8213,
      note: "Our very first date, and my very first flower.",
      photo: "assets/memories/rio-coffee.jpg",
    },
    {
      name: "Barcode Cafe",
      lat: 22.3654,
      lng: 91.8231,
      note: "Jalil Building, 62 East Nasirabad, B B Road, 2 Number Gate, N106, Chattogram 4212",
      photo: "assets/memories/barcode.jpg",
    },
    {
      name: "Terracotta",
      lat: 22.3621,
      lng: 91.8152,
      note: "Arcadia Shopping Centre 3rd floor Khulshi mart building, 4 Zakir Hossain Rd, Chattogram 4203",
      photo: "assets/memories/terracotta.jpg",
    },
    {
      name: "Oro Roasters Chittagong",
      lat: 22.3698,
      lng: 91.8219,
      note: "Level 4, Innovative Bhuiyan Orchid, 1025/A Bayazid Bostami Rd, Chattogram 4203",
      photo: "assets/memories/oro-roasters.jpg",
    },
    {
      name: "Fraiolento Restaurant & Cafe",
      lat: 22.3435,
      lng: 91.8166,
      note: "24 Naval Avenue, C.R.B. Rd, Chattogram",
      photo: "assets/memories/freolento.jpg",
    },
    {
      name: "The Eatalia, Chittagong",
      lat: 22.3596,
      lng: 91.8224,
      note: "7th Floor, Forum Centre, 787/863 CDA Avenue, Chattogram",
      photo: "assets/memories/eatalia.png",
    },
    {
      name: "Foodmarket",
      lat: 22.3612,
      lng: 91.8228,
      note: "154 CDA Avenue, East Nasirabad, Chattogram 4203",
      photo: "assets/memories/food-market.jpg",
    },
    {
      name: "Aarong",
      lat: 22.3648,
      lng: 91.8235,
      note: "1 Biman Bhaban, 2 CDA Avenue, Sholashahar, Chattogram 4025",
      photo: "assets/memories/aarong.png",
    },
    {
      name: "Roadside Kitchen Chittagong",
      lat: 22.3672,
      lng: 91.8227,
      note: "4th Floor, 94 Eves Center, Rd 03, Gate 2, Bayazid Bostami Rd, Chattogram 4203",
      photo: "assets/memories/roadside.jpg",
    },
    {
      name: "Chillox Nasirabad",
      lat: 22.3672,
      lng: 91.8227,
      note: "2nd Floor, 94 Eves Center, Nasirabad Housing Society Rd 03, Gate 2, Chattogram 4203",
      photo: "assets/memories/chillox.jpg",
    },
    {
      name: "Pizza Hut",
      lat: 22.3591,
      lng: 91.822,
      note: "805/B JB Complex, CDA Avenue, GEC Circle, Chattogram 4000",
      photo: "assets/memories/pizza-hut.jpg",
    },
    {
      name: "Saints Cafe",
      lat: 22.3578,
      lng: 91.8216,
      note: "Ground Floor, Bulbul Centre, The Peninsula Chittagong, 486/B O.R. Nizam Rd, Chattogram 4100",
      photo: "assets/memories/saints-cafe.jpg",
    },
    {
      name: "Blues & Brown",
      lat: 22.3698,
      lng: 91.8219,
      note: "5th Floor, Sailor Building, Innovative Bhuiyan Orchid, 1025/A Bayazid Bostami Rd, Chattogram 4203",
      photo: "assets/memories/bnb.jpg",
    },
    {
      name: "Wonderland Shishu Park",
      lat: 22.3256,
      lng: 91.8036,
      note: "Jamboree Field, Agrabad, Chattogram",
      photo: "assets/memories/sishu-park.jpg",
    },
    {
      name: "Foy's Lake",
      lat: 22.3667,
      lng: 91.795,
      note: "Foy's Lake Concord, Zakir Hossain Rd, Pahartali, Chattogram",
      photo: "assets/memories/foys-lake.jpg",
    },
    {
      name: "Chomok Chawkbazar",
      lat: 22.3583,
      lng: 91.8375,
      note: "448/500, Arakan Street, Samsurnahar Villa, Olekha Masjid Circle, Chawkbazar, Chattogram",
      photo: "assets/memories/chomok.jpeg",
    },
  ],

  /* Map tiles. Default: OpenStreetMap standard tiles - free, NO API key needed (fine for a small personal site;
     it must be opened from a real address like http://localhost:8000 or your hosting URL, not from a file:// path).
     Optional softer look: CARTO basemaps now need a free key (https://www.carto.com/basemaps/apikey/ - no account,
     sent by email; in the CARTO dashboard restrict it to your site's domain). To use it, replace mapTiles with:
       "https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=YOUR_KEY"
     Without a key, CARTO draws an "API KEY REQUIRED" watermark over the tiles. Never put a paid/secret key here. */
  mapTiles: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  mapAttribution: "© OpenStreetMap contributors",

  /* ---------- Scene 7: Our date ----------
     A future date counts down, a past date counts up. Change iso and label together. */
  ourDate: {
    iso: "2027-01-14",
    label: "January 14, 2027",
    place: "Terracotta",
  },

  /* ---------- Scene 8: Our song ----------
     youtubeId is the part after  watch?v=  in a YouTube link. Leave "" until you have it.
     Example: https://www.youtube.com/watch?v=AbCdEfGhIjK  ->  "AbCdEfGhIjK" */
  // https://youtu.be/YQ-qToZUybM?si=qYUudIQJFGNcC4SK
  song: {
    title: "Die For You",
    artist: "The Weeknd, Ariana Grande",
    script: "I wish to dedicate to you, my love.",
    youtubeId: "YQ-qToZUybM",
  },

  /* ---------- Sounds ----------
     Put the files in  assets/audio/  and write their names here. To change a sound, change only its src line.
     volume: 0 (silent) to 1 (full). enabled: false turns that one sound off.
     On iPhone the intro tune and the music follow the phone's own volume buttons, not the number here. */
  sounds: {
    // Intro screen, after the first tap (loops)
    intro: { enabled: true, volume: 0.5, src: "assets/audio/twisterium-happy-birthday.mp3" },
    // Background music, after "Open my gift" (loops). If this file is missing, the music button hides itself.
    // Full-quality original, twice the size: "assets/audio/atlasaudio-romantic-piano.mp3"
    music: { enabled: true, volume: 0.45, src: "assets/audio/romantic-piano-128k.mp3" },
    // Every confetti burst
    confetti: { enabled: true, volume: 0.10, src: "assets/audio/chime-sparkles.mp3" },
    // Cheer when all the candles are out
    candles: { enabled: true, volume: 0.85, src: "assets/audio/crowd_celebration.mp3" },
  },
};
