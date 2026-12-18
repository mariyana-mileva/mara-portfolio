import bio from "./assets/works/erion-kapaj/bio.jpg";
import homeShot from "./assets/works/erion-kapaj/home.jpg";
import itemShot from "./assets/works/erion-kapaj/item.jpg";
import worksShot from "./assets/works/erion-kapaj/works.jpg";

export const site = {
  first: "Mariyana",
  last: "Mileva",
  role: "UI/UX · Front-End · Visual Craft",
  location: "Eindhoven, Netherlands",
  email: "mariyana.mileva2@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mariyana-mileva" },
    { label: "GitHub", href: "https://github.com/mariyana-mileva" },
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
    "I design quiet interfaces,",
    "then I build them so they stay that way.",
  ],
  note: "Type, product, and the browser.",
  path: "Paper → Figma → code.",
};

export const contact = {
  line: "Available for project inquiries.",
  write: "send me a message.",
};

export const kinds = [
  { id: "interface", label: "Interface" },
  { id: "graphic", label: "Graphic" },
];

export const projects = [
  {
    slug: "erion-kapaj",
    index: "01",
    kind: "interface",
    title: "Artist portfolio",
    year: "2023",
    kicker: "Web design / development",
    role: "UX researcher, interface designer and front-end developer",
    client: "Erion Kapaj, painter and sculptor",
    tags: ["Portfolio", "Gallery", "Shop"],
    images: [
      {
        src: homeShot,
        alt: "Homepage with a curated selection of work",
        label: "Homepage — A curated selection of the artist's work.",
      },
      {
        src: worksShot,
        alt: "Artwork gallery organised by medium",
        label: "Artwork gallery — Organised by artistic medium.",
      },
      {
        src: itemShot,
        alt: "Artwork detail page",
        label: "Artwork detail — A dedicated space for individual pieces and their context.",
      },
      {
        src: bio,
        alt: "Artist profile",
        label: "Artist profile — An introduction to Kapaj and his artistic practice.",
      },
    ],
    summary:
      "A digital portfolio for a Greek artist, bringing together his artistic practice, body of work and online shop.",
    overview: [
      "Erion Kapaj is a Greek artist working across different artistic mediums, primarily painting and sculpture. Our team designed and developed a website that would give his work a dedicated space online, allowing visitors to discover his practice, explore individual artworks and purchase selected pieces.",
      "My involvement stretched from the initial research phase to the design and development of the homepage, artwork galleries and individual artwork pages.",
    ],
    challenge:
      "Before the project, Erion did not have a dedicated website where people could explore his work. We wanted to create a platform that would not only present his existing collection but could continue to grow alongside his artistic practice.",
    points: [
      "Making his body of work easy to explore.",
      "Connecting the portfolio to an online shop.",
      "Allowing Erion to update the website independently.",
    ],
    process: [
      {
        title: "Understanding the artist",
        text: "We began by interviewing Erion to understand his practice, his needs and what he wanted visitors to experience. Through empathy mapping and task analysis, we also explored how people might navigate and interact with his work online.",
      },
      {
        title: "Designing together",
        text: "Throughout the design process, we presented different interface proposals to Erion. When developing alternative solutions, we involved him in the evaluation process, allowing his feedback to guide our decisions.",
      },
      {
        title: "From design to development",
        text: "I designed the homepage, artwork galleries and individual artwork pages in Figma before translating them into functional interfaces using HTML, CSS and JavaScript.",
      },
    ],
    behind: [
      {
        title: "An interface that gives space to the artwork",
        text: "The website uses a restrained visual language, allowing the colours, textures and details of Erion's work to remain the main focus.",
      },
      {
        title: "A portfolio that can grow",
        text: "Rather than making each artwork a static part of the website, we organised the collection through a JSON file. This meant that new pieces could be added without having to redesign the existing pages.",
      },
      {
        title: "A space for both discovery and purchase",
        text: "The portfolio was designed to function as more than an online exhibition. Visitors could discover an artwork, learn more about it and navigate towards the shop.",
      },
    ],
    outcome:
      "A digital portfolio where Erion's work can be discovered, contextualised and purchased. The website brings his artistic practice into a single digital space while leaving room for his collection to evolve.",
    note: "Some of the content inside the website is filler rather than the actual copy. Our focus was the design, not the content itself.",
    parts: [
      "UX research and client interviews",
      "Information architecture",
      "Interface design",
      "Interactive prototyping",
      "Front-end development of the homepage, galleries and artwork pages",
    ],
  },
];

export const skills = [
  { id: "figma", label: "Figma", kind: "interface", works: ["erion-kapaj"] },
  { id: "prototype", label: "Prototyping", kind: "interface", works: ["erion-kapaj"] },
  { id: "research", label: "UX Research", kind: "interface", works: ["erion-kapaj"] },
  { id: "html-css", label: "HTML & CSS", kind: "interface", works: ["erion-kapaj"] },
  { id: "javascript", label: "JavaScript", kind: "interface", works: ["erion-kapaj"] },
  { id: "indesign", label: "InDesign", kind: "graphic", works: [] },
  { id: "illustrator", label: "Illustrator", kind: "graphic", works: [] },
  { id: "photoshop", label: "Photoshop", kind: "graphic", works: [] },
  { id: "type", label: "Type", kind: "graphic", works: [] },
  { id: "print", label: "Print", kind: "graphic", works: [] },
];

export function skillsFor(slug) {
  return skills.filter((s) => s.works.includes(slug));
}
