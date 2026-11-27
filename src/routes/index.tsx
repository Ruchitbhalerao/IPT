import { createFileRoute } from "@tanstack/react-router";

import { ConferenceSite } from "@/components/conference-site";
import {
  CONFERENCE_BRAND,
  CONFERENCE_DATES,
  CONFERENCE_NAME,
  CONFERENCE_NAME_SHORT,
} from "@/lib/site-config";
import { SOCIAL_LINKS } from "@/lib/social-links";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: CONFERENCE_NAME,
  alternateName: CONFERENCE_BRAND,
  description: CONFERENCE_NAME_SHORT,
  startDate: "2027-03-18",
  endDate: "2027-03-20",
  location: {
    "@type": "Place",
    name: "IIT Bombay",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressCountry: "IN",
    },
  },
  organizer: {
    "@type": "CollegeOrUniversity",
    name: "Indian Institute of Technology Kharagpur",
    url: "https://www.iitkgp.ac.in/",
  },
  sameAs: SOCIAL_LINKS.map((link) => link.url),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${CONFERENCE_BRAND} | IIT Kharagpur` },
      {
        name: "description",
        content: `Join ${CONFERENCE_BRAND}, ${CONFERENCE_NAME_SHORT.toLowerCase()} at IIT Bombay, ${CONFERENCE_DATES}.`,
      },
      { property: "og:title", content: `${CONFERENCE_BRAND} | IIT Kharagpur` },
      {
        property: "og:description",
        content: `From Ideas to Impact, ${CONFERENCE_DATES} at IIT Bombay.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { "script:ld+json": structuredData },
    ],
  }),
  component: ConferenceSite,
});
