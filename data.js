/* DJ Preciosa site data — edit this file to add gigs, mixes, or swap photos.
   Paths are relative to the site root. Hero / about / gallery slots are
   named in photos{} so new IG files dropped in assets/ig/ can be copied
   into assets/photos/ and pointed here in one place.
*/
window.DJ_PRECIOSA = {
  instagramHandle: "@dj.preciosa",
  instagramUrl: "https://www.instagram.com/dj.preciosa/",
  partyHandle: "@preciosanight",
  partyUrl: "https://www.instagram.com/preciosanight/",
  partySite: "https://preciosanight.com",
  partyTix: "https://www.preciosanight.com/tix",
  soundcloudUrl: "https://soundcloud.com/info-preciosanight",
  bookingEmail: "mitch@rolams.com",
  bookingName: "Mitch Rolam",
  management: "Rolam Management",
  managementUrl: "https://rolams.com",
  epk: "assets/DJ-Preciosa-EPK.pdf",

  photos: {
    hero: {
      slot: "hero",
      src: "assets/photos/hero.jpg",
      alt: "DJ Preciosa in sunglasses and yellow-orange braids, photographed from a low angle against a blue sky",
      caption: "Hero",
      note: "High-res portrait from Jay, Dec 6, 2026. Optimized to 1067x1600. The former hero (cropped IG reel still) is kept unused as assets/photos/hero-decks.jpg."
    },
    about: {
      slot: "about-portrait",
      src: "assets/photos/about.jpg",
      alt: "Portrait of DJ Preciosa in orange-and-black braids",
      caption: "",
      note: "EPK IG photo (ig-1)."
    },
    contact: {
      slot: "contact-portrait",
      src: "assets/photos/gallery-02.jpg",
      alt: "DJ Preciosa in the booth, headphones on, racing jacket",
      note: "EPK IG photo (ig-3)."
    },
    socialProof: {
      slot: "mix-social-proof",
      src: "assets/photos/bolo-01.jpg",
      alt: "DJ Preciosa with BOLO at the Hollywood Palladium",
      caption: "With BOLO, Hollywood Palladium, Nov 2026",
      note: "assets/ig/bolo-01.jpg (3072x4096). Social proof, not the hero."
    },
    boloStrip: [
      { slot: "gallery-bolo-02", src: "assets/photos/bolo-02.jpg", alt: "DJ Preciosa at the decks on the Hollywood Palladium stage", note: "Low-res video still 720x960. Keep small." },
      { slot: "gallery-bolo-03", src: "assets/photos/bolo-03.jpg", alt: "DJ Preciosa in the booth at the Hollywood Palladium, facing a packed floor", note: "Low-res video still 720x960. Keep small." },
      { slot: "gallery-bolo-04", src: "assets/photos/bolo-04.jpg", alt: "DJ Preciosa with arms out over the Hollywood Palladium crowd", note: "Low-res video frame; IG chrome inset-cropped. Keep small." },
      { slot: "gallery-bolo-05", src: "assets/photos/bolo-05.jpg", alt: "DJ Preciosa on stage at the Hollywood Palladium, arms raised", note: "Low-res video still 720x960. Keep small." }
    ],
    gallery: [
      { slot: "gallery-crowd-02", src: "assets/photos/crowd-02.jpg", alt: "A packed, orange-lit dance floor in front of the decks", caption: "The floor", note: "assets/ig/02.jpg" },
      { slot: "gallery-crowd-03", src: "assets/photos/crowd-03.jpg", alt: "Black-and-white crowd and stage at Gasolina, The Avalon, Hollywood", caption: "Gasolina at The Avalon, Hollywood", note: "assets/ig/03.jpg — atmosphere only; Jay is not visible. Credit confirmed by Mitch Dec 2, 2026 (Gasolina at House of Blues Anaheim and The Avalon)." },
      { slot: "gallery-01", src: "assets/photos/gallery-01.jpg", alt: "DJ Preciosa on the talent trailer steps at LA Pride", caption: "LA Pride", note: "EPK IG photo (ig-2)." },
      { slot: "gallery-02", src: "assets/photos/gallery-02.jpg", alt: "DJ Preciosa in the booth, headphones on, racing jacket", caption: "In the booth", note: "EPK IG photo (ig-3)." },
      { slot: "gallery-03", src: "assets/photos/gallery-03.jpg", alt: "DJ Preciosa at the decks", caption: "At the decks", note: "EPK IG photo (ig-5)." },
      { slot: "gallery-04", src: "assets/photos/gallery-04.jpg", alt: "DJ Preciosa on the LA Pride main stage, 2024", caption: "LA Pride main stage, 2024", note: "preciosanight.com / EPK pride.jpg. Has a Preciosa Night watermark." },
      { slot: "gallery-05", src: "assets/photos/gallery-05.jpg", alt: "DJ Preciosa at the decks in an LA cap", caption: "At the decks", note: "EPK IG photo (ig-4)." },
      { slot: "gallery-bolo-01", src: "assets/photos/bolo-01.jpg", alt: "DJ Preciosa with BOLO at the Hollywood Palladium", caption: "With BOLO, Hollywood Palladium, Nov 2026", note: "assets/ig/bolo-01.jpg" }
    ],
    unused: [
      { file: "assets/ig/bolo-06.jpg", reason: "Unidentified person; do not use." },
      { file: "assets/photos/hero-decks.jpg", reason: "Former hero (cropped IG reel still). Replaced Dec 6, 2026. Kept in the repo unused." }
    ]
  },

  latestMix: {
    title: "BOLO x PRECIOSA",
    subtitle: "Hollywood Palladium · 11.21.26",
    credit: "Opened for BOLO at the sold-out Hollywood Palladium (Nov 2026)",
    /* Short link from Jay: https://on.soundcloud.com/QroB556Fr2xeDjsB8
       That clipboard URL currently 302s to her SoundCloud profile. The
       opening-set track on that profile (posted Nov 28, 2026) is: */
    soundcloudUrl: "https://soundcloud.com/info-preciosanight/bolo-x-preciosa-set",
    soundcloudShort: "https://on.soundcloud.com/QroB556Fr2xeDjsB8",
    embedSrc: "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Finfo-preciosanight%2Fbolo-x-preciosa-set&color=%23ff2e93&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&visual=false"
  },

  mixes: [
    { title: "DJ Preciosa Vol. 1", url: "https://soundcloud.com/info-preciosanight/dj-preciosa-vol1", year: "2024" },
    { title: "DJ Preciosa Vol. 2", url: "https://soundcloud.com/info-preciosanight/dj-preciosa-vol-2", year: "2024" },
    { title: "Preciosa Vol. 3", url: "https://soundcloud.com/info-preciosanight/preciosa-vol-3", year: "2024" }
  ],

  /* Next Gig countdown (homepage).
     Add confirmed dates below as ISO 8601 with a timezone offset.
     The clock always uses the soonest `start` that is still in the future.
     When a date passes, it rolls over to the next entry automatically.
     If nothing is upcoming, the page shows the fallback ("dates dropping soon")
     and still links to partyTix / countdownFallback.tickets.

     Example to paste in when a date is announced:
       { title: "Preciosita", venue: "The Virgil", city: "Los Angeles",
         start: "2027-01-27T21:00:00-08:00",
         tickets: "https://www.preciosanight.com/tix" }

     Checked Nov 28, 2026 (America/Los_Angeles):
     preciosanight.com and /tix both say "No events at the moment".
     The last listed night was Preciosita Posada at The Virgil,
     Nov 25, 2026, 9:00 PM PT, billed as the final celebration of the year.
     No future date is confirmed, so the fallback is showing. */
  upcomingGigs: [
    {
      title: "Preciosita Posada",
      venue: "The Virgil",
      city: "Los Angeles",
      start: "2026-11-25T21:00:00-08:00",
      tickets: "https://www.preciosanight.com/tix",
      note: "Past — already happened. Left here so rollover skips it."
    }
  ],
  countdownFallback: {
    title: "Next Preciosa Night",
    message: "Dates dropping soon",
    tickets: "https://www.preciosanight.com/tix"
  },

  /* Dated credits — add new gigs at the top of this list. */
  gigs: [
    { title: "Opened for BOLO", detail: "Hollywood Palladium", when: "Nov 2026", city: "Los Angeles" },
    { title: "Ivy Queen Pride Tour w/ Preciosa Night", detail: "The Midway", when: "Jun 2026", city: "San Francisco" },
    { title: "Elsewhere Pride w/ Isabella Lovestory & Lil Mariko", detail: "Elsewhere", when: "Jun 2026", city: "Brooklyn" },
    { title: "Galentine’s Preciosa Night", detail: "Elsewhere", when: "Feb 2026", city: "Brooklyn" },
    { title: "Preciosa Night", detail: "The Regent Theater · Pride + Sep 2026", when: "2026", city: "Los Angeles" },
    { title: "Preciosita", detail: "Monthly queer reggaeton night · The Virgil", when: "Monthly", city: "Los Angeles" },
    { title: "LA Pride main-stage takeover", detail: "Preciosa Night", when: "2024", city: "Los Angeles" }
  ],

  residencies: ["Los Angeles", "San Francisco", "Chicago", "New York"],
  citiesToured: ["San Diego", "Oakland", "NYC", "San Francisco", "Miami"],
  press: ["LA Weekly", "CALÓNews", "Shoutout LA"],
  genres: ["Latin House", "Reggaeton", "Perreo", "Cumbia", "Dembow", "R&B"],

  /* Accolades — add new lines at the top. Shown in the hero press line.
     Wording from Mitch, Dec 2, 2026. */
  accolades: [
    { line: "Featured in LA Weekly's Favorite LGBTQ+ Parties 2025", source: "LA Weekly", year: "2025" }
  ],

  /* "Played For" credits — add new entries at the top.
     Sourced Dec 2, 2026 from Mitch / Jay. */
  playedFor: [
    { name: "Gasolina", detail: "House of Blues Anaheim & The Avalon" },
    { name: "Latination", detail: "" },
    { name: "GLAAD Awards", detail: "" }
  ],

  /* Sold-out shows — add new venues at the top.
     Sourced Dec 2, 2026 from Mitch / Jay. No per-venue city labels. */
  soldOutShows: [
    { name: "Elsewhere" },
    { name: "Brooklyn Made" },
    { name: "Teragram" }
  ],

  /* Already booked — Jay's taken dates for bookers.
     Add or edit entries here (YYYY-MM-DD). `detail` is optional;
     only include a venue or note when Jay named one. Do not invent any.
     The homepage list sorts by date and drops a date once that day has
     ended in America/Los_Angeles.
     Event names updated Dec 7, 2026 from Jay, via Mitch. */
  bookedDates: [
    { date: "2026-12-07", detail: "Condesa Event at Bar Chloe" },
    { date: "2026-12-09", detail: "Perreo Wednesdays @ LA CITA" },
    { date: "2026-12-11", detail: "PIÑA @ LA CITA" },
    { date: "2026-12-12", detail: "Chillout Gardenz, Downtown Ventura" },
    { date: "2026-12-15", detail: "Great White Holiday Party" },
    { date: "2026-12-18", detail: "South Bay Perreo, Manhattan Beach" },
    { date: "2026-12-19", detail: "BOLO Pomona" },
    { date: "2026-12-31", detail: "NYE at the Queen Mary" },
    { date: "2027-01-16", detail: "LA Raver Event" }
  ]
};
