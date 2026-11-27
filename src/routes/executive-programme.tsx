import { createFileRoute } from "@tanstack/react-router";

import { ExecutiveProgramme } from "@/components/executive-programme";

export const Route = createFileRoute("/executive-programme")({
  head: () => ({
    meta: [
      { title: "Executive Programme & FAQs | MIPT Meet 2027" },
      {
        name: "description",
        content:
          "IIT Kharagpur Executive Programme in DeepTech Strategy & Commercialisation — a 60-hour blended executive development certificate programme with FAQs, schedule, fees, and application steps.",
      },
      { property: "og:title", content: "Executive Programme & FAQs | MIPT Meet 2027" },
      {
        property: "og:description",
        content:
          "From Innovation & IP Governance to Technology Transfer & Market Leadership. 15 January – 15 August 2027.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExecutiveProgramme,
});
