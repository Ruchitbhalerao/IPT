import { createFileRoute } from "@tanstack/react-router";

import { ConferenceSite } from "@/components/conference-site";
import {
  CONFERENCE_BRAND,
  CONFERENCE_DATES,
  CONFERENCE_NAME,
  CONFERENCE_NAME_SHORT,
  CONFERENCE_THEME,
  CONFERENCE_VENUE,
} from "@/lib/site-config";
import { SOCIAL_LINKS } from "@/lib/social-links";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: CONFERENCE_NAME,
  alternateName: CONFERENCE_BRAND,
  description: CONFERENCE_THEME,
  startDate: "2027-03-18",
  endDate: "2027-03-20",
  location: {
    "@type": "Place",
    name: CONFERENCE_VENUE,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  },
  organizer: [
    {
      "@type": "CollegeOrUniversity",
      name: "Indian Institute of Technology Bombay",
      url: "https://www.iitb.ac.in/",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Indian Institute of Technology Kharagpur",
      url: "https://www.iitkgp.ac.in/",
    },
  ],
  sameAs: SOCIAL_LINKS.map((link) => link.url),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${CONFERENCE_BRAND} | IIT Bombay & IIT Kharagpur` },
      {
        name: "description",
        content: `Join ${CONFERENCE_BRAND}, ${CONFERENCE_NAME_SHORT.toLowerCase()} in ${CONFERENCE_VENUE}, ${CONFERENCE_DATES}.`,
      },
      {
        property: "og:title",
        content: `${CONFERENCE_BRAND} | IIT Bombay & IIT Kharagpur`,
      },
      {
        property: "og:description",
        content: `${CONFERENCE_THEME}. ${CONFERENCE_DATES} in ${CONFERENCE_VENUE}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { "script:ld+json": structuredData },
    ],
  }),
  component: ConferenceSite,
});
