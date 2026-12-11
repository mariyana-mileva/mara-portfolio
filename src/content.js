export const site = {
  first: "Mariyana",
  last: "Mileva",
  role: "UI/UX · Front-End · Visual Craft",
  location: "Europe",
  email: "hello@mariyana.design",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "Are.na", href: "https://are.na" },
  ],
};

export const tabs = [
  { id: "home", label: "home" },
  { id: "works", label: "works" },
  { id: "skills", label: "skills" },
  { id: "contact", label: "contact" },
];

export const home = {
  lines: [
    "I design interfaces that stay quiet,",
    "then I build them so they stay that way.",
  ],
  note: "Type, product, and the browser.",
  path: "Paper → Figma → code.",
};

export const kinds = [
  { id: "interface", label: "Interface" },
  { id: "graphic", label: "Graphic" },
];

export const projects = [
  {
    slug: "night-line",
    index: "01",
    kind: "interface",
    title: "Night Line",
    year: "2025",
    role: "Product design · frontend",
    tags: ["Transit", "Wayfinding", "React"],
    summary:
      "A late-night transit companion that tells you when to walk, wait, or go home — without a map that shouts.",
    problem:
      "Night buses are sparse and apps still behave like daytime planners. People miss the last connection because the interface hides the one number that matters: will I make it?",
    insight:
      "After riding three night routes and timing transfers, the real job wasn’t ‘find a route’. It was ‘decide in ten seconds whether to stay or leave’.",
    approach: [
      "Cut the map to a single corridor. Transfers become a vertical timeline, not pins.",
      "Live countdown is the primary type. Everything else is secondary until you ask for it.",
      "Pink is reserved for ‘you will miss this’ — never for decoration.",
    ],
    outcome:
      "Prototype tested with eight night riders. Decision time dropped from ~40s of map-staring to a glance.",
  },
  {
    slug: "atelier-ledger",
    index: "02",
    kind: "interface",
    title: "Atelier Ledger",
    year: "2025",
    role: "UX · interface",
    tags: ["Inventory", "Studio ops", "Density"],
    summary: "Stock and cuts for a four-person fashion studio. Dense on purpose, calm on screen.",
    problem:
      "The studio ran inventory in a shared sheet. Missing sizes, duplicate SKUs, and a weekly hour lost to ‘where is the black wool’.",
    insight:
      "They didn’t need a dashboard. They needed a ledger that feels like a cutting table — rows you can scan, not widgets you have to interpret.",
    approach: [
      "Table-first layout. Filters sit in a mono index, not a sidebar of pills.",
      "Status is type color, not badges.",
      "Empty rows stay in the grid so the room of the list never collapses.",
    ],
    outcome: "Weekly stock check went from a meeting to a five-minute scan.",
  },
  {
    slug: "quiet-ticket",
    index: "03",
    kind: "interface",
    title: "Quiet Ticket",
    year: "2024",
    role: "UX research · UI",
    tags: ["Culture", "Checkout", "Accessibility"],
    summary: "Museum tickets that feel like the exhibition, not like booking software.",
    problem:
      "A third-party widget: six steps, three fonts, and a calendar that fought the brand. Visitors bounced on mobile.",
    insight:
      "People already decided to visit. The job of the flow is not to sell — it is to not drop them.",
    approach: [
      "Four steps, one question each.",
      "Access needs sit next to time slots, not in a buried FAQ.",
      "Focus order and large hit areas first.",
    ],
    outcome: "All five test visitors completed the new flow. Keyboard path is fully usable.",
  },
  {
    slug: "after-hours",
    index: "01",
    kind: "graphic",
    title: "After Hours",
    year: "2025",
    role: "Poster · type",
    tags: ["Poster", "Transit", "Print"],
    summary: "A night-bus poster that has to read from across the street and still work as a folded handout.",
    problem:
      "The operator needed one sheet for the stop, the shelter, and a flyer. Existing posters died at arm’s length.",
    insight:
      "The last bus is a time, not a map. The poster’s job is the hour, then the route, then everything else.",
    approach: [
      "One weight of type. Hour is the poster. Route is the caption.",
      "Pink only on the last departure.",
      "Folds into A5 without cutting the time in half.",
    ],
    outcome: "Printed for three night corridors. Shelter version held at 12 metres.",
  },
  {
    slug: "cut-list",
    index: "02",
    kind: "graphic",
    title: "Cut List",
    year: "2025",
    role: "Flyer · editorial",
    tags: ["Flyer", "Fashion", "Type"],
    summary: "A studio flyer that behaves like a cutting ticket — dense, cheap to print, hard to lose.",
    problem:
      "Lookbook PDFs no one printed. The floor needed a sheet they could pin, stain, and still read.",
    insight:
      "The flyer is a tool, not a teaser. If it cannot sit next to the fabric, it is decoration.",
    approach: [
      "Two inks. No photography on the front.",
      "SKU, cut, metres — same order as the ledger.",
      "Perforated edge so a copy can leave with the courier.",
    ],
    outcome: "The studio ran the season on the flyer. The PDF stayed in the archive.",
  },
  {
    slug: "room-four",
    index: "03",
    kind: "graphic",
    title: "Room Four",
    year: "2024",
    role: "Poster · flyer",
    tags: ["Exhibition", "Poster", "Flyer"],
    summary: "An exhibition poster and a takeaway flyer from the same type system.",
    problem:
      "The gallery had a poster that looked like a ticket widget and a flyer that looked like a different show.",
    insight:
      "People keep the flyer. The poster only has to make them take one.",
    approach: [
      "Same three lines on both formats. Nothing else travels.",
      "The room number is the image.",
      "Flyer is the poster cropped, not redesigned.",
    ],
    outcome: "One file, two sizes. Stack of flyers emptied before opening night.",
  },
];

export const skills = [
  { id: "figma", label: "Figma", kind: "interface", works: ["night-line", "atelier-ledger", "quiet-ticket"] },
  { id: "prototype", label: "Prototyping", kind: "interface", works: ["night-line", "quiet-ticket"] },
  { id: "research", label: "UX research", kind: "interface", works: ["quiet-ticket"] },
  { id: "react", label: "React", kind: "interface", works: ["night-line"] },
  { id: "html-css", label: "HTML / CSS", kind: "interface", works: ["night-line", "atelier-ledger", "quiet-ticket"] },
  { id: "javascript", label: "JavaScript", kind: "interface", works: ["night-line", "atelier-ledger"] },
  { id: "indesign", label: "InDesign", kind: "graphic", works: ["after-hours", "cut-list", "room-four"] },
  { id: "illustrator", label: "Illustrator", kind: "graphic", works: ["after-hours", "room-four"] },
  { id: "photoshop", label: "Photoshop", kind: "graphic", works: ["cut-list", "room-four"] },
  { id: "type", label: "Type", kind: "graphic", works: ["after-hours", "cut-list", "room-four"] },
  { id: "print", label: "Print", kind: "graphic", works: ["after-hours", "cut-list", "room-four"] },
];

export function skillsFor(slug) {
  return skills.filter((s) => s.works.includes(slug));
}
