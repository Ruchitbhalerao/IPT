/** Shared conference content and links used by every route's chrome and page UI. */

/** Official conference identity — shared by page UI, metadata and structured data. */
export const CONFERENCE_BRAND = "MIPT Meet 2027";
export const CONFERENCE_NAME_SHORT =
  "International Conference on Management, Innovation, Intellectual Property & Technology Transfer for Viksit Bharat";
export const CONFERENCE_NAME = `${CONFERENCE_NAME_SHORT} (${CONFERENCE_BRAND})`;
export const CONFERENCE_TAGLINE = "From Ideas to Impact";
export const CONFERENCE_THEME =
  "From Ideas to Impact: AI, Emerging Technologies, Management Practices, Indian Knowledge Systems, and IP Ecosystems for Viksit Bharat";
export const CONFERENCE_DATES = "18–20 March 2027";
export const CONFERENCE_VENUE = "Mumbai, Maharashtra";

export const EMAIL = "iptmeet@gmail.com";
export const CONCEPT_NOTE = "/downloads/ipt-meet-2027-concept-note.pdf";
export const BROCHURE_URL = "/DeepTech-Strategy-Commercialisation-Brochure.pdf";
export const ERP_URL = "https://erp.iitkgp.ac.in/CEP/courses.htm";
export const EXECUTIVE_EMAIL = "iitexecutiveprogramme@gmail.com";
export const PROGRAMME_EMAIL = "gouri@rgsoipl.iitkgp.ac.in";

export const contactPeople = [
  { name: "Ms. R. Chameli", phone: "+91-9566038945", href: "tel:+919566038945" },
  { name: "Ms. Rishika Seal", phone: "+91-8897719214", href: "tel:+918897719214" },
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
