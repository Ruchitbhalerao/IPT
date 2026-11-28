/** Shared conference content and links used by every route's chrome and page UI. */

/** Official conference identity — shared by page UI, metadata and structured data. */
export const CONFERENCE_BRAND = "MIPT Meet 2027";
export const CONFERENCE_NAME_SHORT =
  "International Conference on Management, Innovation, Intellectual Property, and Technology Transfer for Viksit Bharat";
export const CONFERENCE_NAME = `${CONFERENCE_NAME_SHORT} (${CONFERENCE_BRAND})`;
export const CONFERENCE_THEME =
  "An international forum on management, innovation, intellectual property, and technology transfer for Viksit Bharat.";
export const CONFERENCE_THEMES_INTRO =
  "Themes are indicative and any submissions related to Management, Innovations, Technology Transfer, IKS, Traditional Knowledge, Law, Policy and Science & Technology are welcome.";
export const CONFERENCE_DATES = "18th–20th March, 2027";
export const CONFERENCE_VENUE = "IIT Bombay";
export const ORGANISING_INSTITUTIONS =
  "Indian Institute of Technology Bombay (IIT Bombay) & Indian Institute of Technology Kharagpur (IIT Kharagpur)";
export const JUBILEE_NOTE =
  "Celebrating IIT Kharagpur Platinum Jubilee (August 18, 2025 – August 18, 2027)";

export const EMAIL = "varadraj@som.iitb.ac.in";
export const CONCEPT_NOTE = "/downloads/ipt-meet-2027-concept-note.pdf";
export const BROCHURE_URL = "/DeepTech-Strategy-Commercialisation-Brochure.pdf";
export const ERP_URL = "https://erp.iitkgp.ac.in/CEP/courses.htm";
export const EXECUTIVE_EMAIL = "iitexecutiveprogramme@gmail.com";
export const PROGRAMME_EMAIL = "gouri@rgsoipl.iitkgp.ac.in";

export type ContactPerson = {
  name: string;
  role: string;
  institute: string;
  email: string;
};

/** Conveners and their official contact addresses from the conference flyer. */
export const contactPeople: ContactPerson[] = [
  {
    name: "Prof. Varadraj Bapat",
    role: "Convener",
    institute: "IIT Bombay",
    email: "varadraj@som.iitb.ac.in",
  },
  {
    name: "Dr. Ranjit Das",
    role: "Co-Convener",
    institute: "IIT Bombay",
    email: "drrkdas@iitb.ac.in",
  },
  {
    name: "Prof. Gouri Gargate",
    role: "Co-Convener",
    institute: "IIT Kharagpur",
    email: "gouri@rgsoipl.iitkgp.ac.in",
  },
];

export type NavItem = {
  label: string;
  href?: string;
  to?: "/" | "/executive-programme";
  hash?: string;
  id?: string;
  dialog?: boolean;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Conference Brochure", id: "brochure", dialog: true },
  { label: "Call for Papers", href: "#cfp", id: "cfp" },
  { label: "Dates & Registration", href: "#dates-registration", id: "dates-registration" },
  { label: "Leadership", href: "#leadership", id: "leadership" },
  { label: "Contact Us", href: "#contact", id: "contact" },
  { label: "Executive Programme", to: "/executive-programme", id: "executive" },
  { label: "FAQs", to: "/executive-programme", hash: "faqs", id: "faqs" },
];

export const sectionIds = ["home", "about", "cfp", "dates-registration", "leadership", "contact"];

export const ctaPrimary =
  "inline-flex items-center justify-center gap-2 rounded-sm bg-brand-magenta px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-magenta/25 transition hover:bg-brand-magenta/90 hover:shadow-xl hover:shadow-brand-magenta/30";
