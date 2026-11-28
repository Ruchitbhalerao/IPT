import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Download,
  Mail,
  Phone,
  Search,
  X,
} from "lucide-react";

import iitJubilee from "@/assets/iit-kharagpur-platinum-jubilee.webp";
import miptAltLogo from "@/assets/mipt-meet-2027-logo-alt.webp";
import { SectionHeading, SectionIndex, SiteFooter, SiteHeader } from "@/components/site-chrome";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BROCHURE_URL,
  ERP_URL,
  EXECUTIVE_EMAIL,
  PROGRAMME_EMAIL,
  ctaPrimary,
  contactPeople,
} from "@/lib/site-config";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ content */

const faqs = [
  {
    id: "faq-01",
    question: "How will this programme help me?",
    answer:
      "This programme is designed to help participants develop practical knowledge and skills in DeepTech innovation, intellectual property, technology transfer, commercialisation, and market strategy. The learning can be applied directly to your professional work, business challenges, research, innovation projects, or consulting cases.",
  },
  {
    id: "faq-02",
    question: "Is the course conducted online or offline?",
    answer:
      "The programme is conducted primarily through a blended learning approach, combining online learning with selected in-person components.",
  },
  {
    id: "faq-03",
    question: "Are the classes conducted virtually?",
    answer:
      "Yes. The learning sessions are designed to be conducted online, offering flexibility for working professionals and executives.",
  },
  {
    id: "faq-04",
    question: "Will the classes be conducted on weekdays or weekends?",
    answer:
      "The programme sessions are scheduled primarily on weekends, making it suitable for working professionals and executives.",
  },
  {
    id: "faq-05",
    question: "How many hours is the certification programme?",
    answer: "This is a 60-hour Executive Certification Programme from IIT Kharagpur.",
  },
  {
    id: "faq-06",
    question: "What is the structure of the 60-hour programme?",
    answer:
      "The programme includes 30 hours of structured learning modules and 30 hours of project work.",
  },
  {
    id: "faq-07",
    question: "What certificate will I receive after completing the programme?",
    answer:
      "On successful completion, participants will receive an Executive Development Programme Certificate from IIT Kharagpur.",
  },
  {
    id: "faq-08",
    question: "Is this a certificate program?",
    answer: "Yes, this is a certificate program offered by IIT Kharagpur.",
  },
  {
    id: "faq-09",
    question: "Why should I choose this programme?",
    answer:
      "This programme is designed to help participants develop practical knowledge and skills in DeepTech innovation, intellectual property, technology transfer, commercialisation, and market strategy. The learning can be applied directly to your professional work, business challenges, research, innovation projects, or consulting cases.",
  },
  {
    id: "faq-10",
    question: "What kind of projects will participants undertake?",
    answer:
      "Participants will work on practical and flexible projects that can be aligned with their day-to-day professional practice, organisational challenges, business problems, research, innovation projects, or consulting cases.",
  },
  {
    id: "faq-11",
    question: "Can I apply what I learn directly to my professional work?",
    answer:
      "Yes. One of the key features of the programme is its practical and application-oriented approach. Participants can connect their learning with real-world problems and apply relevant concepts directly to their professional practice or projects.",
  },
  {
    id: "faq-12",
    question: "Is the programme suitable for working professionals?",
    answer:
      "Yes. The weekend schedule, online learning format, and flexible project-based approach make the programme particularly suitable for executives, professionals, researchers, entrepreneurs, and other working individuals.",
  },
  {
    id: "faq-13",
    question: "Will the project work be flexible?",
    answer:
      "Yes. The project component is intended to be flexible and practice-oriented, allowing participants to relate their learning to relevant real-life challenges and professional contexts.",
  },
  {
    id: "faq-14",
    question: "How many hours will be conducted each weekend?",
    answer:
      "The programme follows a structured schedule spread across the duration of the program. The exact number of teaching hours per weekend/session will be communicated through the detailed programme schedule.",
  },
  {
    id: "faq-15",
    question: "Who should consider enrolling in this programme?",
    answer:
      "The programme is suitable for professionals and individuals interested in DeepTech and emerging technologies, Innovation and entrepreneurship, Intellectual Property and IP strategy, Technology transfer, Research commercialisation, Startup and venture development, and Corporate innovation and strategy.",
  },
  {
    id: "faq-16",
    question: "How to make payment?",
    answer:
      "An e-mail will be communicated from Principal Coordinator/Convenor/Organizer, IIT Kharagpur to the shortlisted applicants stating the payment procedure once shortlisting is confirmed.",
  },
  {
    id: "faq-17",
    question: "Do I have to pay the conference fees separately?",
    answer:
      "No. The executive programme is inclusive of conference fees. The participant does not have to make any separate payment for attending the conference (MIPT Meet 2027).",
  },
  {
    id: "faq-18",
    question: "What does the 30 hrs. Project work include?",
    answer:
      "The 30 hrs. project work includes a step-by-step breakdown of programme projects, discussion of a sample project, guided hands-on project work, the option for participants to bring their own projects, and an end-to-end focus from problem to solution to commercialisation.",
  },
  {
    id: "faq-19",
    question: "Will any booklets be provided?",
    answer:
      "Yes. The programme includes 06 booklets (03 booklets for theory and 03 booklets for practical). Each booklet separately focuses on DeepTech and Commercialisation, Intellectual Property, and Technology Transfer.",
  },
  {
    id: "faq-20",
    question: "Are there any workshops too?",
    answer:
      "Yes. The programme consists of at least 02 workshops — 01 at the start of the programme and 01 at the end of the programme.",
  },
  {
    id: "faq-21",
    question: "What are the Key Highlights of the programme?",
    answer:
      "The programme is inclusive of conference fees, workshop fees, and resources fees, and participants learn from industry experts in the fields of DeepTech, commercialisation, intellectual property, and technology transfer.",
  },
  {
    id: "faq-22",
    question: "I have more doubts, where do I contact?",
    answer: `Contact the executive programme team via email at ${EXECUTIVE_EMAIL} or ${PROGRAMME_EMAIL}. For conference enquiries, contact the conveners listed on the conference website.`,
  },
];

const applicationSteps = [
  {
    title: "Sign Up",
    detail: "Create your account on the IIT Kharagpur ERP continuing education portal.",
  },
  {
    title: "Verify Email-ID",
    detail: "Confirm your registered email address to activate your applicant profile.",
  },
  {
    title: "Login & Complete Profile",
    detail: "Sign in and complete your professional and educational details.",
  },
  {
    title: "Select Program & Apply Now",
    detail:
      "Choose the DeepTech Strategy & Commercialisation programme and submit your application.",
  },
];

const leadership = [
  {
    name: "Prof. Gouri Gargate",
    role: "Programme Director, IIT Kharagpur",
    meta: `${PROGRAMME_EMAIL}  |  +91 7972124930`,
    href: `mailto:${PROGRAMME_EMAIL}`,
    tel: "tel:+917972124930",
  },
  {
    name: "Dr. Shankar Venugopal",
    role: "Industry Mentor",
    meta: "Vice President, Mahindra & Mahindra",
  },
  {
    name: "Dr. Osman Ahmed",
    role: "Industry Mentor",
    meta: "Advisor, Pacific Northwest National Laboratory",
  },
];

const metadataPills = [
  "60 Hours (Blended Mode)",
  "15 Jan – 15 Aug 2027 (6 Months)",
  "Alternate Weekends",
  "Includes MIPT Meet 2027 Conference",
];

/* --------------------------------------------------------------------- page */

export function ExecutiveProgramme() {
  const [query, setQuery] = useState("");
  const [openItems, setOpenItems] = useState<string[]>([]);

  const normalisedQuery = query.trim().toLowerCase();
  const filteredFaqs = useMemo(() => {
    if (!normalisedQuery) return faqs;
    return faqs.filter(
      (faq, index) =>
        faq.question.toLowerCase().includes(normalisedQuery) ||
        faq.answer.toLowerCase().includes(normalisedQuery) ||
        String(index + 1)
          .padStart(2, "0")
          .includes(normalisedQuery),
    );
  }, [normalisedQuery]);

  const allExpanded =
    filteredFaqs.length > 0 && filteredFaqs.every((faq) => openItems.includes(faq.id));

  return (
    <main className="min-h-dvh bg-white">
      <SiteHeader variant="executive" />

      {/* --------------------------------------------------------------- hero */}
      <section id="executive-top" className="relative overflow-hidden bg-brand-navy-deep">
        <div className="pointer-events-none absolute inset-0 hero-stage" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 hero-grid-lines" aria-hidden="true" />

        <div className="shell relative py-16 sm:py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
            <div className="min-w-0">
              <p className="inline-flex max-w-full rounded-sm border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.14em] text-brand-teal-soft/90 sm:text-[11px]">
                IIT Kharagpur · Platinum Jubilee (1951–2027) · Executive Development Certificate
                Programme
              </p>

              <div className="mt-8">
                <SectionIndex index="01" label="Executive Programme" tone="dark" />
              </div>
              <h1 className="mt-4 max-w-3xl break-words font-display text-[clamp(1.9rem,7vw,2.4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.7rem]">
                IIT Kharagpur Executive Programme in{" "}
                <span className="bg-gradient-to-br from-[#FFD6EE] via-[#F585C9] to-[#B82E8D] bg-clip-text text-transparent">
                  DeepTech Strategy &amp; Commercialisation
                </span>
              </h1>
              <p className="mt-5 max-w-2xl font-display text-lg font-semibold leading-snug text-white/85 sm:text-xl">
                From Innovation &amp; IP Governance to Technology Transfer &amp; Market Leadership
              </p>

              <ul className="mt-8 flex flex-wrap gap-2">
                {metadataPills.map((pill) => (
                  <li
                    key={pill}
                    className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-white/85"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal"
                      aria-hidden="true"
                    />
                    {pill}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={BROCHURE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className={ctaPrimary}
                >
                  Download Programme Brochure (PDF)
                  <Download size={17} aria-hidden="true" />
                </a>
                <a
                  href={ERP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-brand-teal hover:bg-white/10"
                >
                  Apply via IIT Kharagpur ERP
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-[26rem]">
              <div
                className="pointer-events-none absolute -inset-4 rounded-sm bg-gradient-to-br from-brand-teal/25 via-transparent to-brand-magenta/30 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative rounded-sm border border-white/15 bg-white p-7 text-brand-navy shadow-[0_40px_120px_-40px_rgba(5,8,30,0.8)] sm:p-8">
                <img
                  src={miptAltLogo}
                  alt="MIPT Meet 2027 conference logo"
                  className="mx-auto mb-6 h-auto w-full max-w-[15rem] object-contain"
                />
                <div className="flex items-center gap-3 border-b border-brand-line pb-5">
                  <img
                    src={iitJubilee}
                    alt="IIT Kharagpur Platinum Jubilee emblem, 1951–2027"
                    className="h-12 w-auto shrink-0 object-contain"
                  />
                  <div>
                    <p className="font-display text-base font-bold leading-tight text-brand-navy">
                      IIT Kharagpur
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-slate">
                      Platinum Jubilee · 1951–2027
                    </p>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-5">
                  <div className="border-l-2 border-brand-teal pl-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-slate">
                      Duration
                    </p>
                    <p className="mt-1 text-sm font-semibold text-brand-navy">6 Months</p>
                  </div>
                  <div className="border-l-2 border-brand-magenta pl-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-slate">
                      Total effort
                    </p>
                    <p className="mt-1 text-sm font-semibold text-brand-navy">60 Hours</p>
                  </div>
                </div>
                <div className="mt-6 space-y-3 border-t border-brand-line pt-5 text-sm">
                  <p className="flex items-center gap-2.5 text-brand-slate">
                    <CalendarDays
                      size={16}
                      className="shrink-0 text-brand-teal"
                      aria-hidden="true"
                    />
                    15 January – 15 August 2027
                  </p>
                  <p className="flex items-center gap-2.5 text-brand-slate">
                    <Clock3 size={16} className="shrink-0 text-brand-teal" aria-hidden="true" />
                    02 sessions every month · alternate weekends
                  </p>
                  <p className="flex items-center gap-2.5 text-brand-slate">
                    <Check size={16} className="shrink-0 text-brand-teal" aria-hidden="true" />
                    MIPT Meet 2027 conference included
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- overview */}
      <section id="overview" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            index="02"
            label="Programme Overview"
            title="Programme Highlights, Schedule & Fees"
            description="A blended executive development certificate programme built around structured learning, applied project work, industry mentorship, and included access to MIPT Meet 2027."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-sm border border-brand-line bg-white p-7 sm:p-9">
              <SectionIndex index="02.1" label="Structure" />
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-brand-navy">
                60 Hours Total
              </h3>
              <div className="mt-6 space-y-4">
                <div className="flex gap-3.5 rounded-sm border border-brand-line bg-brand-surface/70 p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-brand-teal-soft text-xs font-bold text-brand-teal">
                    30
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-brand-navy">Structured Modules</h4>
                    <p className="mt-1 text-sm leading-relaxed text-brand-slate">
                      22 hrs online across 22 modules + 8 hrs in-person 2-day workshop in Chennai,
                      Mumbai, or Kolkata.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3.5 rounded-sm border border-brand-line bg-brand-surface/70 p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-brand-magenta-soft text-xs font-bold text-brand-magenta">
                    30
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-brand-navy">Applied Project Work</h4>
                    <p className="mt-1 text-sm leading-relaxed text-brand-slate">
                      Practice-oriented projects that can be aligned with your work, research,
                      innovation projects, or consulting cases.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            <article className="flex flex-col rounded-sm border border-brand-line bg-brand-surface p-7 sm:p-9">
              <SectionIndex index="02.1" label="Schedule" />
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-brand-navy">
                Six Months, Alternate Weekends
              </h3>
              <dl className="mt-6 space-y-4 border-t border-brand-line pt-6 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-brand-slate">Start Date</dt>
                  <dd className="text-right font-semibold text-brand-navy">15 January 2027</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-brand-slate">End Date</dt>
                  <dd className="text-right font-semibold text-brand-navy">15 August 2027</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-brand-slate">Frequency</dt>
                  <dd className="text-right font-semibold text-brand-navy">
                    02 Sessions Every Month (Alternate Weekends)
                  </dd>
                </div>
              </dl>
              <div className="mt-auto pt-8">
                <a
                  href={BROCHURE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-magenta transition hover:gap-3"
                >
                  Download Programme Brochure
                  <Download size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>

          <div className="mt-14">
            <SectionIndex index="02.2" label="Fee Tiers" />
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
              Registration Fees
            </h3>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <article className="rounded-sm border border-brand-teal/40 bg-brand-teal-soft/40 p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-sm bg-brand-teal px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                    Early Bird
                  </span>
                  <span className="text-[11px] font-semibold text-brand-slate">
                    Up to November 30, 2026
                  </span>
                </div>
                <h4 className="mt-5 text-base font-semibold text-brand-navy">
                  Early Bird Registration
                </h4>
                <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
                  ₹59,000/- <span className="text-lg font-semibold text-brand-slate">+ GST</span>
                </p>
              </article>
              <article className="rounded-sm border border-brand-line bg-white p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-sm bg-brand-surface px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-slate">
                    Standard
                  </span>
                  <span className="text-[11px] font-semibold text-brand-slate">
                    After November 30, 2026
                  </span>
                </div>
                <h4 className="mt-5 text-base font-semibold text-brand-navy">
                  Regular Registration
                </h4>
                <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
                  ₹75,000/- <span className="text-lg font-semibold text-brand-slate">+ GST</span>
                </p>
              </article>
            </div>
            <p className="mt-5 max-w-3xl rounded-sm border border-brand-line bg-brand-surface px-5 py-4 text-sm leading-relaxed text-brand-slate">
              <span className="font-semibold text-brand-navy">Note:</span> Inclusive of MIPT Meet
              2027 International Conference fees, workshop fees, and 06 study booklets (03 theory +
              03 practical).
            </p>
          </div>

          <div className="mt-14">
            <SectionIndex index="02.3" label="Programme Leadership" />
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
              Learn from academia and industry
            </h3>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {leadership.map((person) => (
                <article
                  key={person.name}
                  className="flex flex-col rounded-sm border border-brand-line bg-white p-6 transition hover:border-brand-teal/40 hover:shadow-md hover:shadow-brand-navy/5"
                >
                  <span className="w-fit rounded-sm bg-brand-teal-soft px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-teal">
                    {person.role}
                  </span>
                  <h4 className="mt-4 text-base font-semibold leading-snug text-brand-navy">
                    {person.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate">{person.meta}</p>
                  {person.href ? (
                    <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-brand-line pt-5 text-sm">
                      <a
                        href={person.href}
                        className="inline-flex items-center gap-1.5 break-all font-semibold text-brand-magenta transition hover:text-brand-navy"
                      >
                        <Mail size={14} className="shrink-0" aria-hidden="true" />
                        {PROGRAMME_EMAIL}
                      </a>
                      <a
                        href={person.tel}
                        className="inline-flex items-center gap-1.5 font-semibold text-brand-magenta transition hover:text-brand-navy"
                      >
                        <Phone size={14} aria-hidden="true" />
                        +91 7972124930
                      </a>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- faqs */}
      <section
        id="faqs"
        aria-labelledby="faqs-title"
        className="scroll-mt-20 border-y border-brand-line bg-brand-surface py-16 sm:py-20 lg:py-24"
      >
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="03"
              label="FAQs"
              title="Frequently Asked Questions"
              description="Answers to the most common questions about the executive programme, its structure, projects, fees, and application process."
              titleId="faqs-title"
            />
            <div className="flex w-full flex-col gap-2 lg:w-80">
              <label
                htmlFor="faq-search"
                className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-slate"
              >
                Search all 22 FAQs
              </label>
              <div className="flex items-center gap-2 rounded-sm border border-brand-line bg-white px-4 py-2.5 transition focus-within:border-brand-teal focus-within:ring-4 focus-within:ring-brand-teal/10">
                <Search size={17} className="shrink-0 text-brand-teal" aria-hidden="true" />
                <input
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search questions and answers"
                  className="w-full bg-transparent text-sm text-brand-navy outline-none placeholder:text-brand-slate/70"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear FAQ search"
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-sm text-brand-slate transition hover:bg-brand-line/60 hover:text-brand-navy"
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-brand-line bg-white px-5 py-4">
            <p aria-live="polite" className="text-sm text-brand-slate">
              Showing <span className="font-semibold text-brand-navy">{filteredFaqs.length}</span>{" "}
              of {faqs.length} questions
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setOpenItems(filteredFaqs.map((faq) => faq.id))}
                disabled={allExpanded}
                className="rounded-sm border border-brand-line bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-navy transition hover:border-brand-teal hover:text-brand-teal disabled:cursor-not-allowed disabled:opacity-50"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={() => setOpenItems([])}
                disabled={openItems.length === 0}
                className="rounded-sm border border-brand-line bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-navy transition hover:border-brand-teal hover:text-brand-teal disabled:cursor-not-allowed disabled:opacity-50"
              >
                Collapse All
              </button>
            </div>
          </div>

          {filteredFaqs.length > 0 ? (
            <Accordion
              type="multiple"
              value={openItems}
              onValueChange={setOpenItems}
              className="mt-6 grid gap-3 lg:grid-cols-2"
            >
              {filteredFaqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className={cn(
                    "h-fit rounded-sm border border-brand-line bg-white px-5 transition-colors data-[state=open]:border-brand-teal/50 data-[state=open]:bg-brand-teal-soft/30",
                  )}
                >
                  <AccordionTrigger className="gap-4 py-5 text-left text-sm font-semibold leading-snug text-brand-navy hover:no-underline [&>svg]:text-brand-teal">
                    <span className="flex items-start gap-3.5">
                      <span className="mt-0.5 shrink-0 font-mono text-[11px] font-bold text-brand-magenta">
                        {String(faqs.indexOf(faq) + 1).padStart(2, "0")}
                      </span>
                      <span>{faq.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pl-[1.9rem] text-sm leading-relaxed text-brand-slate">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="mt-6 rounded-sm border border-dashed border-brand-line bg-white px-6 py-12 text-center">
              <p className="text-base font-semibold text-brand-navy">
                No FAQs match “{query.trim()}”.
              </p>
              <p className="mt-1 text-sm text-brand-slate">
                Try a broader keyword, or browse all 22 questions.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-4 rounded-sm border border-brand-navy/15 bg-white px-4 py-2 text-sm font-semibold text-brand-navy transition hover:border-brand-navy/30"
              >
                Reset search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* --------------------------------------------------- apply & contact */}
      <section id="apply" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            index="04"
            label="How to Apply & Contact"
            title="Application Steps & Contact Secretariat"
            description="Applications are submitted through the IIT Kharagpur ERP continuing education portal. Follow the four steps below and reach the executive programme team if you need assistance."
          />

          <div className="mt-10">
            <SectionIndex index="04.1" label="How to Apply" />
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
              Four steps to your application
            </h3>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {applicationSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="group relative rounded-sm border border-brand-line bg-white p-6 transition hover:border-brand-teal/40 hover:shadow-md hover:shadow-brand-navy/5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-sm bg-brand-teal-soft text-sm font-bold text-brand-teal transition group-hover:bg-brand-teal group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="mt-4 text-sm font-semibold leading-snug text-brand-navy">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate">{step.detail}</p>
                  {index < applicationSteps.length - 1 ? (
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="absolute -right-3 top-11 hidden h-4 w-4 text-brand-line lg:block"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-col gap-3 rounded-sm border border-brand-line bg-brand-surface p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-brand-navy">
                  Select Program &amp; Apply Now
                </p>
                <p className="mt-1 break-all text-sm text-brand-slate">{ERP_URL}</p>
              </div>
              <a
                href={ERP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(ctaPrimary, "shrink-0")}
              >
                Apply via ERP
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-14">
            <SectionIndex index="04.2" label="Contact Secretariat" />
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
              Talk to the executive programme team
            </h3>
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              <div className="rounded-md border border-brand-line/50 bg-brand-surface p-6 shadow-sm transition hover:border-brand-teal/60 hover:bg-brand-teal/5 sm:p-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-slate/70">
                  Executive programme email
                </p>
                <div className="mt-5 flex flex-col gap-4">
                  <a
                    href={`mailto:${EXECUTIVE_EMAIL}`}
                    className="inline-flex items-center gap-2.5 break-all text-base font-semibold text-brand-navy/90 transition hover:text-brand-magenta"
                  >
                    <Mail size={17} className="shrink-0 text-brand-teal/90" aria-hidden="true" />
                    {EXECUTIVE_EMAIL}
                  </a>
                  <a
                    href={`mailto:${PROGRAMME_EMAIL}`}
                    className="inline-flex items-center gap-2.5 break-all text-base font-semibold text-brand-navy/90 transition hover:text-brand-magenta"
                  >
                    <Mail size={17} className="shrink-0 text-brand-teal/90" aria-hidden="true" />
                    {PROGRAMME_EMAIL}
                  </a>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {contactPeople.map((person) => (
                  <a
                    key={person.name}
                    href={`mailto:${person.email}`}
                    className="flex flex-col rounded-md border border-brand-line/50 bg-white p-6 shadow-sm transition hover:border-brand-teal/60 hover:bg-brand-surface/50 hover:shadow-md"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-teal/90">
                      {person.role}
                    </span>
                    <span className="mt-2 block text-sm font-semibold leading-tight text-brand-navy/90">
                      {person.name}
                    </span>
                    <span className="mt-1.5 block text-xs text-brand-slate/70">
                      {person.institute}
                    </span>
                    <span className="mt-2 block break-all text-sm text-brand-magenta/90">
                      {person.email}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-4 rounded-md border border-brand-line/50 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-slate/70">
                  Host institute
                </p>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/85">
                  Indian Institute of Technology Kharagpur
                  <br />
                  Kharagpur, West Bengal, India — 721302
                </p>
              </div>
              <a
                href="https://www.iitkgp.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-magenta/90 transition hover:gap-2.5 hover:text-brand-magenta"
              >
                www.iitkgp.ac.in
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter variant="executive" />
    </main>
  );
}
