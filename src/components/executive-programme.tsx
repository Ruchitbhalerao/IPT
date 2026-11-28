import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Download,
  Mail,
  Phone,
} from "lucide-react";

import iitJubilee from "@/assets/iit-kharagpur-platinum-jubilee.webp";
import miptAltLogo from "@/assets/mipt-meet-2027-logo-alt.webp";
import { SectionHeading, SectionIndex, SiteFooter, SiteHeader } from "@/components/site-chrome";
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

const applicationSteps = [
  {
    title: "Sign Up",
    detail: "Create your account on the IIT Kharagpur ERP continuing education portal",
  },
  {
    title: "Verify Email-ID",
    detail: "Confirm your registered email address to activate your applicant profile",
  },
  {
    title: "Login & Complete Profile",
    detail: "Sign in and complete your professional and educational details",
  },
  {
    title: "Select Program & Apply Now",
    detail:
      "Choose the DeepTech Strategy & Commercialisation programme and submit your application",
  },
];

const leadership = [
  {
    name: "Prof Gouri Gargate",
    role: "Programme Director, IIT Kharagpur",
    meta: `${PROGRAMME_EMAIL}  |  +91 7972124930`,
    href: `mailto:${PROGRAMME_EMAIL}`,
    tel: "tel:+917972124930",
  },
  {
    name: "Dr Shankar Venugopal",
    role: "Industry Mentor",
    meta: "Vice President, Mahindra & Mahindra",
  },
  {
    name: "Dr Osman Ahmed",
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
            description="A blended executive development certificate programme built around structured learning, applied project work, industry mentorship, and included access to MIPT Meet 2027"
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
                      Mumbai, or Kolkata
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
                      innovation projects, or consulting cases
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
              03 practical)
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

      {/* --------------------------------------------------- apply & contact */}
      <section id="apply" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            index="03"
            label="How to Apply & Contact"
            title="Application Steps & Contact Secretariat"
            description="Applications are submitted through the IIT Kharagpur ERP continuing education portal Follow the four steps below and reach the executive programme team if you need assistance"
          />

          <div className="mt-10">
            <SectionIndex index="03.1" label="How to Apply" />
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
            <SectionIndex index="03.2" label="Contact Secretariat" />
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
                  <div
                    key={person.name}
                    className="flex flex-col rounded-md border border-brand-line/50 bg-white p-6 shadow-sm"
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
                  </div>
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
