import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  File,
  FileText,
  Layout,
  Mail,
  Search,
  X,
} from "lucide-react";

import iitBombayLogo from "@/assets/iit-bombay-logo.svg";
import iitJubilee from "@/assets/iit-kharagpur-platinum-jubilee.webp";
import iitKharagpurLogo from "@/assets/iit-kharagpur-logo.svg";
import miptBadge from "@/assets/mipt-meet-2027-badge.webp";
import miptFullLogo from "@/assets/mipt-meet-2027-full-logo.webp";
import {
  SectionHeading,
  SectionIndex,
  SiteFooter,
  SiteHeader,
  SocialPillLinks,
} from "@/components/site-chrome";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BROCHURE_URL,
  CONFERENCE_DATES,
  CONFERENCE_NAME_SHORT,
  CONFERENCE_THEMES_INTRO,
  CONFERENCE_THEME,
  CONFERENCE_VENUE,
  EMAIL,
  JUBILEE_NOTE,
  ORGANISING_INSTITUTIONS,
  contactPeople,
  ctaPrimary,
} from "@/lib/site-config";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ content */

const journey = [
  { step: "01", title: "Ideas", note: "Discover" },
  { step: "02", title: "Protection", note: "Safeguard" },
  { step: "03", title: "Innovation", note: "Advance" },
  { step: "04", title: "Impact", note: "Transform" },
];

const publications = [
  "Scopus Indexed Proceeding Publication",
  "Scopus Indexed Special Issue Publication",
];

const features = [
  {
    title: "Separate Track for Post-Graduate Students",
    text: "A dedicated track and submission category for post-graduate students.",
  },
  {
    title: "Speaking Slots for Industry & IP Professionals",
    text: "Speaking slots for industry leaders and IP professionals.",
  },
  {
    title: "Pre-Conference Workshop: March 18, 2027",
    text: "A pre-conference workshop on March 18, 2027.",
  },
  {
    title: "International Speakers Including WIPO & Max Planck Institute",
    text: "International speakers including WIPO and the Max Planck Institute.",
  },
  {
    title: "Special Panel on IKS & Traditional Knowledge",
    text: "A special panel on Indian Knowledge Systems and traditional knowledge.",
  },
  {
    title: "Special Panel on IP Professionals Focused on Best Statutory Practices",
    text: "IP professionals discuss best statutory practices.",
  },
  {
    title: "Special Panel on IP Finance & Technology Commercialization",
    text: "A special panel on IP finance and technology commercialization.",
  },
  {
    title: "Special Panel on AI & Research Challenges",
    text: "A special panel on AI and research challenges.",
  },
];

const stakeholders = [
  {
    tag: "Track I",
    title: "Academia and Research",
    detail: "Academicians, researchers, and scholars working at the frontier of their fields.",
  },
  {
    tag: "Track II",
    title: "Industry & IP Professionals",
    detail: "Industry leaders, IP professionals, trademark and patent agents.",
  },
  {
    tag: "Track III",
    title: "Post-Graduate Students",
    detail: "PG students in MBA, law, policy, humanities, science, and technology.",
  },
  {
    tag: "Track IV",
    title: "Specialists and Policy Makers",
    detail: "Government, institutional, and innovation-ecosystem leaders shaping policy.",
  },
];

const submissionCategories = [
  "Extended Abstracts Submissions",
  "PG Students Submissions",
  "Speaking Slots Submissions",
  "Workshop Proposal Submissions",
  "Poster Submissions",
];

const tracks = [
  "Contemporary Management Practices in the AI & Digital Era",
  "Innovation Ecosystems & R&D Management",
  "Indian Knowledge Systems (IKS) & Indic Management",
  "Technology Commercialization, IP Valuation & Venture Ecosystems",
  "IP Law, Policy, Governance & Emerging Technologies",
  "Traditional Knowledge, Cultural Heritage & Inclusive Growth",
  "Sustainable Technologies, Public Value and Innovation for Viksit Bharat",
].map((title, index) => ({ id: index + 1, title }));

type MilestoneStatus = "complete" | "active" | "upcoming";

type Milestone = {
  date: string;
  label: string;
  /** Inclusive start of this phase, in the conference's timezone (IST). */
  start: string;
  /** Inclusive end of the final phase; earlier phases end when the next one starts. */
  end?: string;
};

const milestones: Milestone[] = [
  {
    date: "30 November 2026",
    label: "Announcement & Call for Papers",
    start: "2026-11-30T00:00:00+05:30",
  },
  {
    date: "30 December 2026",
    label: "Extended Abstract Submission Deadline",
    start: "2026-12-30T00:00:00+05:30",
  },
  {
    date: "05 January 2027",
    label: "Acceptance Notification Starts From",
    start: "2027-01-05T00:00:00+05:30",
  },
  {
    date: "18th–20th March, 2027",
    label: "MIPT Meet 2027",
    start: "2027-03-18T00:00:00+05:30",
    end: "2027-03-20T23:59:59+05:30",
  },
];

function getMilestoneStatuses(now: Date): MilestoneStatus[] {
  const time = now.getTime();

  return milestones.map((milestone, index) => {
    const start = new Date(milestone.start).getTime();
    const next = milestones[index + 1];
    const end = milestone.end
      ? new Date(milestone.end).getTime()
      : next
        ? new Date(next.start).getTime()
        : null;

    if (time < start) return "upcoming";
    if (end !== null && time >= end) return "complete";
    return "active";
  });
}

const submissionResources = [
  {
    title: "Extended Abstract Length",
    note: "1500 words.",
    icon: <FileText size={18} aria-hidden="true" />,
  },
  {
    title: "Executive Summary for Speaking Slot",
    note: "1000 words.",
    icon: <Layout size={18} aria-hidden="true" />,
  },
  {
    title: "Originality Requirement",
    note: "All submissions must be original, unpublished, and not currently under review elsewhere.",
    icon: <File size={18} aria-hidden="true" />,
  },
  {
    title: "Submission Categories",
    note: "Extended abstracts, PG students, speaking slots, workshop proposals, and posters.",
    icon: <ArrowUpRight size={18} aria-hidden="true" />,
  },
];

const registrationFees = [
  {
    category: "Industry & IP Professionals including Trademark and Patent Agents",
    amount: "4,500.00",
  },
  { category: "Faculty", amount: "3,500.00" },
  { category: "Research Scholar (National & International)", amount: "2,000.00" },
  {
    category: "PG Students (MBA, Law, Policy, Humanities, Science & Technology)",
    amount: "1,500.00",
  },
  { category: "International Faculty & Industry, IP Professionals", amount: "5,000.00" },
  { category: "Workshop Registration", amount: "800.00" },
];

const leadershipGroups = [
  {
    id: "chair",
    label: "Conference Chair",
    description: "Leading the conference vision and programme.",
    people: [{ role: "Conference Chair", name: "Prof. Varadraj Bapat", institute: "IIT Bombay" }],
  },
  {
    id: "co-chairs",
    label: "Conference Co-Chairs",
    description: "Supporting conference leadership across both organising institutions.",
    people: [
      { role: "Conference Co-Chair", name: "Prof. Gouri Gargate", institute: "IIT Kharagpur" },
      { role: "Conference Co-Chair", name: "Dr. Ranjit Das", institute: "IIT Bombay" },
    ],
  },
];

/* ------------------------------------------------------------------ timeline */

function KeyDatesTimeline() {
  const [now, setNow] = useState(() => new Date());

  // Keep an open tab in sync as the conference moves from phase to phase.
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  const statuses = useMemo(() => getMilestoneStatuses(now), [now]);
  const hasStarted = statuses.some((status) => status !== "upcoming");

  return (
    <div className="relative mt-7">
      <span
        className="absolute top-2 bottom-2 left-1 w-px bg-white/15 lg:top-1 lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto"
        aria-hidden="true"
      />
      <ol className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {milestones.map((milestone, index) => {
          const status = statuses[index];
          const isLive = status === "active";
          const isComplete = status === "complete";
          const isNext = !hasStarted && index === 0;

          return (
            <li key={milestone.label} className="relative pl-8 lg:pl-0 lg:pr-5">
              <span
                className={cn(
                  "absolute left-0 top-1 grid h-2 w-2 place-items-center rounded-sm border bg-brand-navy lg:static lg:mb-6",
                  isLive
                    ? "border-brand-magenta ring-4 ring-brand-magenta/25"
                    : isComplete
                      ? "border-brand-teal-soft bg-brand-teal-soft"
                      : "border-white/40",
                )}
                aria-hidden="true"
              >
                {isLive ? <span className="h-1 w-1 rounded-full bg-brand-magenta" /> : null}
              </span>

              {isLive || isComplete || isNext ? (
                <p
                  className={cn(
                    "mb-2 inline-flex items-center gap-2 rounded-sm px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em]",
                    isLive
                      ? "bg-brand-magenta/15 text-brand-magenta-soft"
                      : "bg-white/[0.06] text-white/50",
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      isLive ? "bg-brand-magenta" : "bg-white/40",
                    )}
                    aria-hidden="true"
                  />
                  {isLive ? "Active / Live" : isComplete ? "Completed" : "Upcoming"}
                </p>
              ) : null}

              <time className="block text-xs font-semibold uppercase tracking-[0.1em] text-brand-teal-soft">
                {milestone.date}
              </time>
              <h3 className="mt-1.5 text-base font-semibold leading-snug text-white">
                {milestone.label}
              </h3>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* --------------------------------------------------------------------- page */

export function ConferenceSite() {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  const normalisedQuery = query.trim().toLowerCase();
  const filteredTracks = useMemo(() => {
    if (!normalisedQuery) return tracks;
    return tracks.filter(
      (track) =>
        track.title.toLowerCase().includes(normalisedQuery) ||
        String(track.id).padStart(2, "0").includes(normalisedQuery),
    );
  }, [normalisedQuery]);

  const showMoreCard =
    !normalisedQuery ||
    "much more cross-disciplinary submissions welcome".includes(normalisedQuery);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const field = document.createElement("textarea");
        field.value = EMAIL;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        document.body.removeChild(field);
      }
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <main className="min-h-dvh bg-white">
      <SiteHeader />

      {/* -------------------------------------------------------------- hero */}
      <section id="home" className="relative overflow-hidden scroll-mt-20 bg-brand-navy-deep">
        <div className="pointer-events-none absolute inset-0 hero-stage" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 hero-grid-lines" aria-hidden="true" />

        <div className="shell relative grid items-center gap-14 py-14 sm:py-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:py-24">
          <div>
            <h1 className="font-display text-[3rem] font-extrabold leading-[0.92] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
              MIPT Meet{" "}
              <span className="bg-gradient-to-br from-[#FFD6EE] via-[#F585C9] to-[#B82E8D] bg-clip-text text-transparent">
                2027
              </span>
            </h1>

            <p className="mt-6 max-w-xl font-display text-base font-semibold leading-snug text-white/85 sm:text-lg">
              {CONFERENCE_NAME_SHORT}
            </p>

            <div className="mt-7 flex items-center gap-1.5" aria-hidden="true">
              <span className="h-px w-12 bg-brand-teal" />
              <span className="h-px w-3 bg-brand-magenta" />
            </div>

            <p className="mt-6 max-w-xl font-display text-lg font-semibold leading-snug text-white sm:text-xl">
              {CONFERENCE_THEME}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
              {ORGANISING_INSTITUTIONS}. {JUBILEE_NOTE}.
            </p>

            <dl className="mt-8 grid max-w-xl gap-5 border-t border-white/10 pt-6 sm:grid-cols-2">
              <div className="border-l-2 border-brand-teal pl-3.5">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                  Dates
                </dt>
                <dd className="mt-1 text-sm font-semibold text-white">{CONFERENCE_DATES}</dd>
              </div>
              <div className="border-l-2 border-brand-magenta pl-3.5">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                  Venue
                </dt>
                <dd className="mt-1 text-sm font-semibold text-white">{CONFERENCE_VENUE}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#cfp" className={ctaPrimary}>
                Explore Call for Papers
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href="#dates-registration"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/10"
              >
                Important Dates
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-[30rem]">
            <div
              className="pointer-events-none absolute -inset-5 rounded-sm bg-gradient-to-br from-brand-teal/25 via-transparent to-brand-magenta/30 blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-sm border border-white/15"
              aria-hidden="true"
            />

            <div className="relative rounded-sm border border-white/15 bg-white p-6 shadow-[0_40px_120px_-40px_rgba(5,8,30,0.8)] sm:p-8">
              <img
                src={miptFullLogo}
                alt="MIPT Meet 2027 — International Conference on Management, Innovation, Intellectual Property, and Technology Transfer for Viksit Bharat"
                className="mx-auto h-auto w-full object-contain"
              />

              <div className="mt-8 border-t border-brand-line" aria-hidden="true" />

              <div className="mt-6 text-center">
                <p className="inline-flex items-center rounded-sm border border-brand-navy/10 bg-brand-surface px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-navy/65">
                  {CONFERENCE_VENUE}
                </p>
                <p className="mt-4 font-display text-2xl font-extrabold tracking-tight text-brand-navy">
                  {CONFERENCE_DATES}
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-slate">
                  International Conference
                </p>
              </div>

              <div className="mt-6 border-t border-brand-line pt-5">
                <p className="text-center text-[9px] font-bold uppercase tracking-[0.2em] text-brand-slate">
                  Organised by
                </p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="flex flex-col items-center gap-2 text-center">
                    <img
                      src={iitBombayLogo}
                      alt="Indian Institute of Technology Bombay"
                      className="h-14 w-auto object-contain"
                    />
                    <p className="font-display text-xs font-bold leading-tight text-brand-navy">
                      IIT Bombay
                    </p>
                    <p className="text-[9px] leading-snug text-brand-slate">Mumbai, Maharashtra</p>
                  </div>
                  <div className="flex flex-col items-center gap-2 border-l border-brand-line text-center">
                    <img
                      src={iitKharagpurLogo}
                      alt="Indian Institute of Technology Kharagpur"
                      className="h-14 w-auto object-contain"
                    />
                    <p className="font-display text-xs font-bold leading-tight text-brand-navy">
                      IIT Kharagpur
                    </p>
                    <p className="text-[9px] leading-snug text-brand-slate">
                      Kharagpur, West Bengal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* core journey strip */}
        <div className="relative border-y border-white/10 bg-brand-navy-deep/70 text-white backdrop-blur-sm">
          <div className="shell grid gap-8 py-10 lg:grid-cols-[minmax(0,14rem)_1fr] lg:items-center lg:gap-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                The conference journey
              </p>
              <p className="mt-2 text-2xl font-semibold leading-snug text-white">
                From possibility
                <br className="hidden lg:block" /> to progress.
              </p>
            </div>
            {/* Mobile/tablet: 2-col grid; Desktop: flex row with arrow connectors */}
            <ol className="grid gap-3 sm:grid-cols-2 lg:flex lg:items-stretch lg:gap-0">
              {journey.map((item, index) => (
                <li key={item.title} className="contents">
                  <div className="flex flex-1 items-center gap-3.5 rounded-sm border border-white/10 bg-white/[0.04] px-4 py-4 transition-colors hover:border-brand-teal/30 hover:bg-white/[0.07]">
                    <span className="font-mono text-sm font-bold tracking-wider text-brand-teal">
                      {item.step}
                    </span>
                    <span className="min-w-0 border-l border-white/10 pl-3">
                      <span className="block text-sm font-semibold text-white">{item.title}</span>
                      <span className="block text-xs text-white/50">{item.note}</span>
                    </span>
                  </div>
                  {index < journey.length - 1 && (
                    <div aria-hidden="true" className="hidden shrink-0 items-center px-1 lg:flex">
                      <ArrowRight size={14} className="text-brand-teal/60" />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- highlights */}
      <section aria-labelledby="highlights-title" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              index="01"
              label="Highlights"
              title="Conference Publications & Highlights"
              description="Scopus indexed publication opportunities, international speakers, dedicated post-graduate and industry tracks, and special panels on the themes shaping Viksit Bharat."
              titleId="highlights-title"
            />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {publications.map((publication) => (
              <div
                key={publication}
                className="flex items-center gap-3 rounded-sm border border-brand-magenta/30 bg-brand-magenta-soft px-5 py-4"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-sm bg-brand-magenta text-white">
                  <Check size={16} aria-hidden="true" />
                </span>
                <p className="font-display text-sm font-bold text-brand-navy sm:text-base">
                  {publication}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ title, text }) => (
              <article
                key={title}
                className="flex flex-col rounded-sm border border-brand-line bg-white p-6"
              >
                <h3 className="text-base font-semibold text-brand-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- about */}
      <section
        id="about"
        aria-labelledby="about-title"
        className="scroll-mt-20 border-y border-brand-line bg-brand-surface py-16 sm:py-20 lg:py-24"
      >
        <div className="shell">
          <SectionHeading
            index="02"
            label="About"
            title="Conference Overview"
            description="Organised by IIT Bombay and IIT Kharagpur, MIPT Meet 2027 is an international forum for researchers, practitioners, and policymakers working on management, innovation, intellectual property, and technology transfer for Viksit Bharat."
            titleId="about-title"
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="flex flex-col rounded-sm border border-brand-line bg-white p-7 sm:p-9">
              <span className="w-fit rounded-sm bg-brand-magenta-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-magenta">
                About MIPT Meet 2027
              </span>
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-brand-navy">
                A multidisciplinary platform for the innovation economy
              </h3>
              <p className="mt-4 text-base leading-relaxed text-brand-slate">
                MIPT Meet 2027 unites researchers, academicians, industry and IP professionals,
                policymakers, entrepreneurs, and post-graduate students to deliberate on management,
                innovation, intellectual property, Indian Knowledge Systems, and technology
                transfer.
              </p>
              <p className="mt-4 text-base leading-relaxed text-brand-slate">
                The conference creates a shared space to exchange ideas, present research, examine
                policy challenges, and build meaningful collaboration across academia, industry,
                government, and innovation ecosystems.
              </p>
              <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-brand-line pt-6 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-slate">
                    Dates
                  </dt>
                  <dd className="mt-1 font-semibold text-brand-navy">{CONFERENCE_DATES}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-slate">
                    Venue
                  </dt>
                  <dd className="mt-1 font-semibold text-brand-navy">{CONFERENCE_VENUE}</dd>
                </div>
              </dl>
            </article>

            <article className="flex flex-col rounded-sm border border-brand-line bg-white p-7 sm:p-9">
              <span className="w-fit rounded-sm bg-brand-teal-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-teal">
                About IIT Kharagpur
              </span>
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-brand-navy">
                India&apos;s first IIT. An Institute of National Importance.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-brand-slate">
                Established in 1951, the Indian Institute of Technology Kharagpur is the first and
                one of the most prestigious IITs in India. Recognised as an Institute of National
                Importance, it has pioneered education and research across science, engineering,
                technology, management, and the social sciences.
              </p>
              <p className="mt-4 text-base leading-relaxed text-brand-slate">
                Its world-class laboratories, research centres, and facilities drive advances from
                artificial intelligence, energy, and space technology to sustainable deep tech. The
                institute is celebrating its Platinum Jubilee from August 18, 2025 to August 18,
                2027.
              </p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-brand-line pt-6">
                <img
                  src={iitJubilee}
                  alt="IIT Kharagpur Platinum Jubilee emblem, 1951–2027"
                  className="h-16 w-auto object-contain"
                />
                <a
                  href="https://www.iitkgp.ac.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-magenta transition hover:gap-3"
                >
                  Discover IIT Kharagpur
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>

          {/* official conference badge */}
          <div className="mt-10 grid items-center gap-8 rounded-sm border border-brand-line bg-white p-7 sm:grid-cols-[minmax(0,16rem)_1fr] sm:gap-12 sm:p-9">
            <img
              src={miptBadge}
              alt="Official MIPT Meet 2027 conference badge — 18th–20th March, 2027"
              className="mx-auto h-auto w-full max-w-[16rem] object-contain"
            />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-teal">
                Official conference identity
              </p>
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
                MIPT Meet 2027
              </h3>
              <p className="mt-3 text-base leading-relaxed text-brand-slate">
                {CONFERENCE_NAME_SHORT}
              </p>
              <p className="mt-4 text-sm font-semibold text-brand-magenta">
                {CONFERENCE_DATES} · for Viksit Bharat
              </p>
            </div>
          </div>

          <div className="mt-14">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionIndex index="02.1" label="Stakeholders" />
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
                  Participant Groups
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-brand-slate">
                Four participant groups: academia and research, professional practitioners,
                postgraduate students, and policy specialists.
              </p>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {stakeholders.map(({ tag, title, detail }, index) => (
                <article
                  key={title}
                  className="rounded-sm border border-brand-line bg-white p-6 transition hover:border-brand-teal/40 hover:shadow-md hover:shadow-brand-navy/5"
                >
                  <div className="flex items-center justify-between border-b border-brand-line/80 pb-3">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-teal">
                      {tag}
                    </span>
                    <span className="font-mono text-xs font-semibold text-brand-slate/60">
                      0{index + 1}
                    </span>
                  </div>
                  <h4 className="mt-4 text-base font-semibold leading-snug text-brand-navy">
                    {title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- executive programme CTA */}
      <section
        aria-labelledby="executive-callout-title"
        className="border-y border-brand-line bg-brand-surface py-16 sm:py-20"
      >
        <div className="shell">
          <div className="relative overflow-hidden rounded-sm border border-brand-line bg-brand-navy p-8 text-white sm:p-12">
            <div
              className="pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full bg-brand-teal/10 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-brand-magenta/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
              <div>
                <SectionIndex index="02.2" label="Executive Programme" tone="dark" />
                <h2
                  id="executive-callout-title"
                  className="mt-4 text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-white"
                >
                  IIT Kharagpur Executive Programme in DeepTech Strategy &amp; Commercialisation
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
                  A 60-hour blended executive development certificate programme — from innovation
                  and IP governance to technology transfer and market leadership. Includes MIPT Meet
                  2027 conference access.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["60 Hours (Blended Mode)", "15 Jan – 15 Aug 2027", "Alternate Weekends"].map(
                    (pill) => (
                      <span
                        key={pill}
                        className="inline-flex items-center rounded-sm border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-white/85"
                      >
                        {pill}
                      </span>
                    ),
                  )}
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link to="/executive-programme" className={ctaPrimary}>
                    Explore Programme &amp; FAQs
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <a
                    href={BROCHURE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-brand-teal hover:bg-white/10"
                  >
                    Download Programme Brochure
                    <Download size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="rounded-sm border border-white/15 bg-white p-7 text-brand-navy sm:p-9">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-teal">
                  Executive Development Certificate Programme
                </p>
                <p className="mt-4 font-display text-3xl font-extrabold tracking-tight text-brand-navy">
                  60 Hours
                </p>
                <p className="mt-1 text-sm text-brand-slate">
                  30 hours of structured modules + 30 hours of applied project work
                </p>
                <div className="mt-6 space-y-3 border-t border-brand-line pt-6 text-sm">
                  <p className="flex items-center justify-between gap-4">
                    <span className="text-brand-slate">Duration</span>
                    <span className="font-semibold">15 Jan – 15 Aug 2027</span>
                  </p>
                  <p className="flex items-center justify-between gap-4">
                    <span className="text-brand-slate">Mode</span>
                    <span className="font-semibold">Blended · Alternate Weekends</span>
                  </p>
                  <p className="flex items-center justify-between gap-4">
                    <span className="text-brand-slate">Conference</span>
                    <span className="font-semibold">MIPT Meet 2027 included</span>
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-brand-line pt-5">
                  <img
                    src={iitJubilee}
                    alt="IIT Kharagpur Platinum Jubilee emblem, 1951–2027"
                    className="h-11 w-auto shrink-0 object-contain"
                  />
                  <p className="text-[10px] font-semibold uppercase leading-snug tracking-[0.14em] text-brand-slate">
                    IIT Kharagpur
                    <br />
                    Platinum Jubilee · 1951–2027
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- cfp */}
      <section
        id="cfp"
        aria-labelledby="cfp-title"
        className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="03"
              label="Call for Papers"
              title="Conference Themes and Submissions"
              description="Original, unpublished work is invited across seven indicative themes and five submission categories."
              titleId="cfp-title"
            />
            <div className="flex w-full flex-col gap-2 lg:w-80">
              <label
                htmlFor="track-search"
                className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-slate"
              >
                Search the 7 themes
              </label>
              <div className="flex items-center gap-2 rounded-sm border border-brand-line bg-brand-surface px-4 py-2.5 transition focus-within:border-brand-teal focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-teal/10">
                <Search size={17} className="shrink-0 text-brand-teal" aria-hidden="true" />
                <input
                  id="track-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder=""
                  className="w-full bg-transparent text-sm text-brand-navy outline-none placeholder:text-brand-slate/70"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear track search"
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-sm text-brand-slate transition hover:bg-brand-line/60 hover:text-brand-navy"
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-2.5 rounded-sm border border-brand-line bg-brand-surface px-5 py-4">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-slate">
              Conference Submissions
            </span>
            {submissionCategories.map((category) => (
              <span
                key={category}
                className="inline-flex items-center gap-1.5 rounded-sm border border-brand-line bg-white px-3 py-1.5 text-xs font-semibold text-brand-navy"
              >
                <Check size={13} className="text-brand-teal" aria-hidden="true" />
                {category}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-3">
            <div>
              <SectionIndex index="03.1" label="Research Areas" />
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
                Conference Themes
              </h3>
            </div>
            <p aria-live="polite" className="text-sm text-brand-slate">
              Showing <span className="font-semibold text-brand-navy">{filteredTracks.length}</span>{" "}
              of {tracks.length} themes
            </p>
          </div>
          <p className="mt-1.5 text-sm text-brand-slate">{CONFERENCE_THEMES_INTRO}</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {filteredTracks.map((track) => (
              <article
                key={track.id}
                className="group flex items-center gap-4 rounded-sm border border-brand-line bg-white p-5 transition hover:border-brand-teal/40 hover:shadow-md hover:shadow-brand-navy/5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-brand-teal-soft text-xs font-bold text-brand-teal transition group-hover:bg-brand-teal group-hover:text-white">
                  {String(track.id).padStart(2, "0")}
                </span>
                <h3 className="flex-1 text-sm font-semibold leading-snug text-brand-navy">
                  {track.title}
                </h3>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-brand-line transition group-hover:text-brand-magenta"
                />
              </article>
            ))}

            {showMoreCard ? (
              <article className="group flex items-center gap-4 rounded-sm border border-dashed border-brand-magenta/40 bg-brand-magenta-soft p-5 transition hover:border-brand-magenta/60">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-brand-magenta text-sm font-bold text-white">
                  +
                </span>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold leading-snug text-brand-magenta">
                    &amp; much more…
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-brand-navy/70">
                    Cross-disciplinary submissions welcome.
                  </p>
                </div>
              </article>
            ) : null}

            {filteredTracks.length === 0 && !showMoreCard ? (
              <div className="col-span-full rounded-sm border border-dashed border-brand-line bg-brand-surface px-6 py-10 text-center">
                <p className="text-base font-semibold text-brand-navy">
                  No themes match “{query.trim()}”.
                </p>
                <p className="mt-1 text-sm text-brand-slate">
                  Try a broader keyword, or explore the full list.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mt-4 rounded-sm border border-brand-navy/15 bg-white px-4 py-2 text-sm font-semibold text-brand-navy transition hover:border-brand-navy/30"
                >
                  Reset search
                </button>
              </div>
            ) : null}
          </div>

          <div className="mt-12 relative overflow-hidden rounded-sm border border-brand-line bg-brand-navy p-8 text-white sm:p-12 lg:p-14">
            <div
              className="pointer-events-none absolute -top-10 -right-10 h-48 w-48 rounded-full bg-brand-teal/[0.08] blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-brand-magenta/[0.08] blur-3xl"
              aria-hidden="true"
            />

            <div className="relative max-w-3xl">
              <SectionIndex index="03.2" label="Submission Guidelines" tone="dark" />
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Extended Abstract / Speaking Slots Guidelines
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
                Extended abstracts are limited to 1500 words, and the executive summary for a
                speaking slot is limited to 1000 words.
              </p>
            </div>

            {/* originality requirement strip */}
            <div className="mt-12 rounded-sm border border-white/20 bg-white/[0.06] px-6 py-5 sm:px-8 sm:py-6">
              <p className="text-sm leading-relaxed text-white/85">
                All submissions must be original, unpublished, and not currently under review
                elsewhere.
              </p>
            </div>

            {/* resource cards */}
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {submissionResources.map((resource) => (
                <article
                  key={resource.title}
                  className="group flex flex-col gap-3 rounded-sm border border-white/10 bg-white/[0.03] p-6 hover:border-brand-teal/50 hover:bg-white/[0.06] transition"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-sm bg-brand-teal-soft text-brand-teal transition group-hover:bg-brand-teal group-hover:text-white">
                    {resource.icon}
                  </div>
                  <h3 className="text-base font-semibold leading-snug text-white">
                    {resource.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/60">{resource.note}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- dates & registration */}
      <section
        id="dates-registration"
        aria-labelledby="dates-title"
        className="relative scroll-mt-20 overflow-hidden bg-brand-navy py-16 text-white sm:py-20 lg:py-24"
      >
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-sm border border-white/5"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-52 -left-32 h-[28rem] w-[28rem] rounded-sm border border-white/5"
          aria-hidden="true"
        />

        <div className="shell relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              index="04"
              label="Dates & Registration"
              title="Key Dates and Deadlines"
              description="Submission deadlines, acceptance notification, and conference dates for MIPT Meet 2027."
              tone="dark"
              titleId="dates-title"
            />
            <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
              2026 <span className="mx-2 inline-block h-px w-8 align-middle bg-brand-magenta" />{" "}
              2027
            </p>
          </div>

          <p className="mt-10 w-fit rounded-sm border border-brand-magenta/50 bg-brand-magenta/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-magenta-soft">
            Mark your calendar on
          </p>

          <KeyDatesTimeline />

          <div className="mt-14 grid gap-8 rounded-sm border border-white/10 bg-white/[0.04] p-7 sm:p-9 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
            <div>
              <SectionIndex index="04.1" label="Registration" tone="dark" />
              <h3 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Registration Information
              </h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">
                MIPT Meet 2027 welcomes delegates from academia, industry, government, and practice.
                Choose the category that matches your participation, including workshop
                registration.
              </p>
            </div>

            <div className="rounded-sm border border-white/15 bg-brand-navy-deep/60 p-6">
              <div className="border-b border-white/10 pb-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-teal-soft/80">
                  Registration Fees (INR) excluding 18% GST
                </p>
              </div>
              <table className="mt-4 w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">
                    <th scope="col" className="pb-2 pr-3 font-bold">
                      Category
                    </th>
                    <th scope="col" className="pb-2 text-right font-bold">
                      Fee (INR)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {registrationFees.map(({ category, amount }) => (
                    <tr key={category} className="border-b border-white/[0.07] align-top">
                      <td className="py-2.5 pr-3 leading-snug text-white/75">{category}</td>
                      <td className="whitespace-nowrap py-2.5 text-right font-semibold text-white">
                        ₹{amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- leadership */}
      <section
        id="leadership"
        aria-labelledby="leadership-title"
        className="scroll-mt-20 border-b border-brand-line bg-brand-surface py-16 sm:py-20 lg:py-24"
      >
        <div className="shell">
          <SectionHeading
            index="05"
            label="Leadership"
            title="Conference Leadership"
            description={`Conference Chair and Co-Chairs from IIT Bombay and IIT Kharagpur. ${JUBILEE_NOTE}.`}
            titleId="leadership-title"
          />

          <Tabs defaultValue="patrons" className="mt-10">
            <TabsList
              aria-label="Leadership categories"
              className="flex h-auto w-full flex-wrap justify-start gap-2 rounded-sm bg-transparent p-0"
            >
              {leadershipGroups.map((group) => (
                <TabsTrigger
                  key={group.id}
                  value={group.id}
                  className="rounded-sm border border-brand-line bg-white px-4 py-2 text-sm font-semibold text-brand-slate shadow-none transition hover:border-brand-teal/40 hover:text-brand-navy data-[state=active]:border-brand-magenta data-[state=active]:bg-brand-magenta data-[state=active]:text-white data-[state=active]:shadow-sm"
                >
                  {group.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {leadershipGroups.map((group) => (
              <TabsContent key={group.id} value={group.id} className="mt-6">
                <div className="rounded-sm border border-brand-line bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-brand-line pb-6">
                    <div>
                      <h3 className="text-lg font-semibold text-brand-navy">{group.label}</h3>
                      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-brand-slate">
                        {group.description}
                      </p>
                    </div>
                    <span className="rounded-sm bg-brand-surface px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-teal">
                      Confirmed
                    </span>
                  </div>

                  <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {group.people.map((person) => (
                      <li
                        key={person.name}
                        className="rounded-sm border border-brand-line bg-brand-surface/70 p-5"
                      >
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-magenta">
                          {person.role}
                        </p>
                        <p className="mt-3 text-base font-semibold leading-snug text-brand-navy">
                          {person.name}
                        </p>
                        <p className="mt-1 text-sm text-brand-slate">{person.institute}</p>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-brand-slate">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal"
                      aria-hidden="true"
                    />
                    {ORGANISING_INSTITUTIONS}.
                  </p>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* ------------------------------------------------------------ contact */}
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch lg:gap-12">
            {/* Header text spanning both columns */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              <SectionIndex index="06" label="Contact Us" />
              <h2
                id="contact-title"
                className="mt-0 text-[clamp(1.8rem,3.2vw,2.6rem)] font-bold tracking-tight leading-[1.12] text-brand-navy sm:text-[2.2rem] lg:text-[3rem]"
              >
                Connect With Us
              </h2>
              <p className="mt-2 max-w-xl text-[clamp(0.95rem,1.1vw,1.05rem)] leading-relaxed text-body-text">
                For enquiries on submissions, registration, sponsorship, and collaboration, contact
                the conference conveners.
              </p>
            </div>

            {/* Left column: contact cards */}
            <div className="flex flex-col gap-9">
              {/* Official email card */}
              <div className="rounded-md border border-brand-line/50 bg-brand-surface p-6 sm:p-7 shadow-sm transition-all duration-300 ease-out hover:border-brand-teal/60 hover:bg-brand-teal/5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-slate/70">
                  Official contact email
                </p>
                <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:gap-6">
                  <div className="flex items-center gap-2.5">
                    <Mail size={17} className="shrink-0 text-brand-teal/90" aria-hidden="true" />
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-base font-semibold text-brand-navy/90 transition hover:text-brand-magenta"
                    >
                      {EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-brand-line/60 bg-white px-4 py-2.5 text-[10px] font-semibold text-brand-navy/85 shadow-sm transition-all duration-300 ease-out hover:border-brand-teal/50 hover:text-brand-teal hover:bg-brand-teal/5 hover:shadow-md"
                  >
                    {copied ? (
                      <>
                        <Check size={13} aria-hidden="true" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        Copy Email
                      </>
                    )}
                    <span aria-live="polite" className="sr-only">
                      {copied ? "Email address copied to clipboard" : ""}
                    </span>
                  </button>
                </div>
              </div>

              {/* Conveners and co-conveners */}
              <div className="grid gap-5 sm:grid-cols-2">
                {contactPeople.map((person) => (
                  <a
                    key={person.name}
                    href={`mailto:${person.email}`}
                    className="flex flex-col rounded-md border border-brand-line/50 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:border-brand-teal/60 hover:bg-brand-surface/50 hover:shadow-md"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-teal/90">
                      Connect With Us
                    </span>
                    <span className="mt-2 block text-sm font-semibold text-brand-navy/90 leading-tight">
                      {person.name}
                    </span>
                    <span className="mt-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-brand-slate/70">
                      {person.role} · {person.institute}
                    </span>
                    <span className="mt-2 block break-all text-sm text-brand-magenta/90">
                      {person.email}
                    </span>
                  </a>
                ))}
              </div>

              {/* Host institutes card */}
              <div className="rounded-md border border-brand-line/50 bg-white p-6 sm:p-7 shadow-sm transition-all duration-300 ease-out hover:border-brand-teal/60 hover:shadow-sm">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-slate/70">
                  Host institutes
                </p>
                <div className="mt-4 grid gap-5">
                  <div>
                    <p className="text-sm leading-relaxed text-brand-navy/85">
                      Indian Institute of Technology Bombay
                      <br />
                      Powai, Mumbai, Maharashtra, India — 400076
                    </p>
                    <a
                      href="https://www.iitb.ac.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-magenta/90 transition-all duration-300 ease-out hover:text-brand-magenta hover:gap-2"
                    >
                      www.iitb.ac.in
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                  <div className="border-t border-brand-line/50 pt-5">
                    <p className="text-sm leading-relaxed text-brand-navy/85">
                      Indian Institute of Technology Kharagpur
                      <br />
                      Kharagpur, West Bengal, India — 721302
                    </p>
                    <a
                      href="https://www.iitkgp.ac.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-magenta/90 transition-all duration-300 ease-out hover:text-brand-magenta hover:gap-2"
                    >
                      www.iitkgp.ac.in
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                  <p className="border-t border-brand-line/50 pt-5 text-xs leading-relaxed text-brand-slate">
                    {JUBILEE_NOTE}.
                  </p>
                </div>
              </div>
            </div>

            {/* Right column: venue map — stretches to end where the host institutes card ends */}
            <div className="flex flex-col h-full">
              <div className="flex flex-col h-full overflow-hidden rounded-md border border-brand-line/50 bg-brand-surface shadow-sm transition-all duration-300 ease-out hover:border-brand-teal/60 hover:shadow-md">
                <div className="flex items-center justify-between gap-3 border-b border-brand-line/40 bg-white px-6 py-4.5 shrink-0">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-teal/90">
                      Conference venue
                    </p>
                    <p className="mt-1 text-sm font-semibold text-brand-navy/90">
                      {CONFERENCE_VENUE}
                    </p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Indian+Institute+of+Technology+Bombay+Powai+Mumbai"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-teal/90 transition-colors hover:text-brand-teal hover:underline"
                  >
                    Open in Maps
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
                <div className="relative min-h-[360px] flex-1 w-full">
                  <iframe
                    title="Google Map of Indian Institute of Technology Bombay, Powai, Mumbai"
                    src="https://maps.google.com/maps?q=Indian%20Institute%20of%20Technology%20Bombay%2C%20Powai%2C%20Mumbai%20400076&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="absolute inset-0 h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

            {/* Official social channels — spans both columns */}
            <div className="lg:col-span-2 rounded-md border border-brand-line/50 bg-brand-surface p-6 sm:p-7 shadow-sm">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-slate/70">
                Official Social Channels
              </p>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                Follow MIPT Meet 2027 for conference updates and announcements.
              </p>
              <SocialPillLinks className="mt-5" />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
