/* ---------- Content (edit these to change the page) ---------- */

export const ACADEMY = "Undisputed Fight Club";

// Used by the footer
export const ACADEMY_INFO = {
  name: ACADEMY,
  address: "Alamdar Road Mariabad, Quetta, Balochistan",
  // One line per entry, for example "Saturday to Friday: 4 P.M. to 6 P.M."
  openingHours: ["[OPENING HOURS]"],
  instagramUrl: "https://www.instagram.com/undisputed_fight_club1/",
  youtubeUrl: "https://www.youtube.com/@Asif_Hazara",
  whatsappUrl: "https://wa.me/923191374677",
  whatsappDisplay: "+92 319 1374677",
};

export const NAV_LINKS = [
  { href: "#programs", label: "Programs" },
  { href: "#schedule", label: "Schedule" },
  { href: "#coaches", label: "Coaches" },
  { href: "#achievements", label: "Achievements" },
];

export const PROGRAMS = [
  {
    id: "mma",
    title: "Mixed Martial Arts",
    text: "Striking, grappling and the transitions between them.",
  },
  {
    id: "bjj",
    title: "Brazilian Ju-Jitsu",
    text: "Gi and no-gi groundwork, positional drilling and live rolling. ",
  },
  {
    id: "kickboxing",
    title: "Kick Boxing",
    text: "Kicks, punches and footwork work on pads and bags.",
  },
  {
    id: "boxing",
    title: "Boxing",
    text: "Footwork, combinations and defense, from fundamentals to sparring.",
  },
];

// Class days for each program (keys match the program ids above)
const CLASS_DAYS = {
  mma: "Saturday, Monday, Tuesday",
  bjj: "Tuesday, Wednesday",
  kickboxing: "Wednesday, Thursday",
  boxing: "Thursday, Friday",
};

// Class time for each program
const CLASS_TIME = {
  mma: "4 P.M. to 5 P.M.",
  bjj: "5 P.M. to 6 P.M.",
  kickboxing: "4 P.M. to 5 P.M.",
  boxing: "5 P.M. to 6 P.M.",
};

export const SCHEDULE = PROGRAMS.map((p) => ({
  name: p.title,
  days: CLASS_DAYS[p.id],
  time: CLASS_TIME[p.id],
  coach: "Muhammad Asif",
}));

export const COACHES = [
  {
    name: "Muhammad Asif",
    role: "· Black Belt from Pakistan Ju-Jitsu Fedration ·First BJJ Blue and Purple Belt in Balochistan ·National BJJ NO-GI Gold Medalist ·National BJJ Silver Medalist ·National MMA Bronze Medalist",
  },
];

export const TICKER_TEXT = `Train · Spar · Repeat · ${ACADEMY} ·`;