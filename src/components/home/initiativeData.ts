export type Initiative = {
  slug: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  details: string;
  focus: string[];
};

export const initiatives: Initiative[] = [
  {
    slug: "eye-campus",
    title: "Eye Campus",
    text: "We work with schools to offer eye checks and help students who struggle to see the board.",
    image: "/initiative-schools.webp",
    alt: "A pupil having an eye check at school",
    details:
      "Eye Campus brings practical vision support into school communities, helping identify students who may need further eye care.",
    focus: ["School based eye checks", "Early identification of vision difficulties", "Support for students who need a next step"],
  },
  {
    slug: "community-care",
    title: "EyeSmart Community Care",
    text: "We bring screenings and eye health education to communities where a clinic can be hard to reach.",
    image: "/initiative-community.webp",
    alt: "An optometrist screening a community member",
    details:
      "Community Care takes screening and eye health education closer to people, especially in places where reaching a clinic can be difficult.",
    focus: ["Community vision screenings", "Eye health education", "Helping people understand where to seek care"],
  },
  {
    slug: "eye-workforce",
    title: "EyeSmart Workforce",
    text: "We help teams spot vision problems and choose eye protection for the work they do.",
    image: "/initiative-workplace.webp",
    alt: "A tailor wearing glasses while sewing",
    details:
      "EyeSmart Workforce helps employers and teams make vision part of a safer, healthier working day.",
    focus: ["Workplace vision awareness", "Spotting possible vision problems", "Choosing eye protection for the task"],
  },
];
