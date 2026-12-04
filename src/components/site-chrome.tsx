import { Fragment, useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUp, Download, Menu, X } from "lucide-react";

import iitJubilee from "@/assets/iit-kharagpur-platinum-jubilee.webp";
import miptLogo from "@/assets/mipt-meet-2027-logo.webp";
import { SOCIAL_LINKS } from "@/lib/social-links";
import {
  CONCEPT_NOTE,
  CONCEPT_NOTE_FILENAME,
  CONFERENCE_DATES,
  CONFERENCE_NAME_SHORT,
  CONFERENCE_VENUE,
  JUBILEE_NOTE,
  contactPeople,
  ctaPrimary,
  navItems,
  sectionIds,
  type NavItem,
} from "@/lib/site-config";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------ shared config */

/* ------------------------------------------------------------- shared pieces */

/** Pads only the leading index segment to two digits: "2" -> "02", "3.2" -> "03.2". */
function formatIndex(index: string): string {
  const [first = "", ...rest] = index.split(".");
  const paddedFirst = /^\d+$/.test(first) ? first.padStart(2, "0") : first;
  return [paddedFirst, ...rest].join(".");
}

/**
 * Architectural index kicker: a two-digit mono number, slash separator, crisp
 * uppercase label and a short hairline rule instead of a floating dot.
 */
export function SectionIndex({
  index,
  label,
  tone = "light",
}: {
  index: string;
  label: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="flex items-center gap-3">
      <p
        className={cn(
          "flex items-center gap-2.5 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.12em] tiny:whitespace-normal",
          dark ? "text-brand-teal-soft/80" : "text-brand-teal",
        )}
      >
        <span
          className={cn(
            "font-mono text-xs font-bold",
            dark ? "text-brand-magenta-soft" : "text-brand-magenta",
          )}
        >
          {formatIndex(index)}
        </span>
        <span aria-hidden="true" className={dark ? "text-white/25" : "text-brand-line"}>
          /
        </span>
        <span>{label}</span>
      </p>
      <span
        aria-hidden="true"
        className={cn(
          "h-px min-w-8 max-w-[4rem] flex-1 tiny:hidden",
          dark ? "bg-white/20" : "bg-brand-line",
        )}
      />
    </div>
  );
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  tone = "light",
  titleId,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  titleId?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className="max-w-3xl">
      <SectionIndex index={index} label={label} tone={tone} />
      <h2
        id={titleId}
        className={cn(
          "mt-3 text-3xl font-bold tracking-tight sm:text-4xl",
          dark ? "text-white" : "text-brand-navy",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            dark ? "text-white/70" : "text-brand-slate",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Text counterpart of the "Celebrating Platinum Jubilee" graphic, sized to sit
 * between the MIPT Meet logo and the IIT Kharagpur jubilee emblem in the lockup.
 */
function JubileeCelebration({ compact = false }: { compact?: boolean }) {
  return (
    <span
      role="img"
      aria-label="Celebrating IIT Kharagpur Platinum Jubilee, August 18 2025 to August 18 2027"
      className={cn(
        "flex shrink-0 flex-col items-center justify-center leading-none",
        compact ? "hidden sm:flex" : "flex tiny:hidden",
      )}
    >
      <span
        className={cn(
          "font-script text-brand-navy",
          compact ? "text-[11px] sm:text-[13px]" : "text-[13px] sm:text-[15px]",
        )}
      >
        Celebrating
      </span>
      <span
        className={cn(
          "font-display font-extrabold uppercase tracking-tight text-brand-navy",
          compact ? "text-[7px] sm:text-[8px]" : "text-[8px] sm:text-[10px]",
        )}
      >
        Platinum Jubilee
      </span>
      <span
        className={cn(
          "mt-0.5 hidden items-center justify-center rounded-full bg-[#F58220] font-bold text-white",
          compact ? "px-1.5 text-[6px] sm:inline-flex" : "px-2 text-[7px] sm:inline-flex",
        )}
      >
        18 Aug 2025 – 18 Aug 2027
      </span>
    </span>
  );
}

export function BrandLockup({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <span className={cn("flex items-center gap-3 transition-all duration-300 ease-out", className)}>
      <img
        src={miptLogo}
        alt="MIPT Meet 2027"
        className={cn(
          "w-auto object-contain transition-all duration-300 ease-out",
          compact
            ? "h-7 max-w-[6.5rem] sm:h-8 sm:max-w-[8rem]"
            : "h-9 max-w-[8.5rem] sm:h-10 sm:max-w-[10rem] xl:h-8 xl:max-w-[8rem] 2xl:h-10 2xl:max-w-[10rem] tiny:h-7 tiny:max-w-[6.5rem]",
        )}
      />
      <span
        className={cn(
          "w-px shrink-0 bg-brand-line transition-all duration-300 ease-out",
          compact ? "h-7" : "h-9 xl:h-8 2xl:h-9 tiny:h-7",
        )}
        aria-hidden="true"
      />
      <JubileeCelebration compact={compact} />
      <span
        className={cn(
          "w-px shrink-0 bg-brand-line transition-all duration-300 ease-out",
          compact ? "hidden h-7 sm:block" : "h-9 xl:h-8 2xl:h-9 tiny:hidden",
        )}
        aria-hidden="true"
      />
      <img
        src={iitJubilee}
        alt="IIT Kharagpur Platinum Jubilee emblem, 1951–2027"
        className={cn(
          "w-auto shrink-0 object-contain transition-all duration-300 ease-out",
          compact ? "h-7 sm:h-8" : "h-9 sm:h-10 xl:h-8 2xl:h-10 tiny:h-7",
        )}
      />
    </span>
  );
}

/** Renders a crisp monochrome brand glyph from the shared SOCIAL_LINKS config. */
function SocialIcon({ path, size, className }: { path: string; size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  );
}

/** Horizontal pill links with an icon, platform name and public handle. */
export function SocialPillLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {SOCIAL_LINKS.map(({ platform, url, label, ariaLabel, iconPath }) => (
        <li key={platform}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            className="group inline-flex items-center gap-2 rounded-sm border border-brand-line bg-white px-3 py-2 text-xs font-semibold text-brand-navy shadow-sm transition-all duration-300 ease-out hover:border-brand-teal hover:bg-brand-teal-soft hover:text-brand-teal"
          >
            <SocialIcon
              path={iconPath}
              size={16}
              className="shrink-0 text-brand-teal/90 transition-colors group-hover:text-brand-teal"
            />
            <span>{platform}</span>
            <span className="font-normal text-brand-slate/70 transition-colors group-hover:text-brand-teal/70">
              · {label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Compact row of square icon-only links, styled for a light or dark surface. */
export function SocialIconLinks({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {SOCIAL_LINKS.map(({ platform, url, ariaLabel, iconPath }) => (
        <li key={platform}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            className={cn(
              "grid h-9 w-9 place-items-center rounded-sm border transition-all duration-300 ease-out",
              dark
                ? "border-white/15 bg-white/[0.04] text-white/70 hover:border-brand-teal hover:bg-brand-teal hover:text-white"
                : "border-brand-line bg-white text-brand-navy/70 hover:border-brand-teal hover:bg-brand-teal-soft hover:text-brand-teal",
            )}
          >
            <SocialIcon path={iconPath} size={17} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------- header */

export function SiteHeader({ variant = "home" }: { variant?: "home" | "executive" }) {
  const isHome = variant === "home";
  const { hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId] = useState(isHome ? "home" : "executive");

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openBrochure = useCallback(() => {
    setMenuOpen(false);
    setBrochureOpen(true);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setCollapsed(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Router hash updates do not trigger native anchor scrolling on client-side navigation.
  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(decodeURIComponent(hash.replace(/^#/, "")));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.5, 1] },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [isHome]);

  const renderNavItem = (item: NavItem, mobile = false) => {
    const active = Boolean(item.id && activeId === item.id && (isHome || item.id === "executive"));

    if (item.dialog) {
      return (
        <button
          type="button"
          onClick={openBrochure}
          className={
            mobile
              ? "my-3 inline-flex w-full items-center justify-center rounded-sm bg-brand-magenta px-5 py-3 text-sm font-semibold text-white"
              : cn(
                  "ml-1 inline-flex shrink-0 items-center whitespace-nowrap rounded-sm bg-brand-magenta px-3 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:bg-brand-magenta/90 2xl:ml-2 2xl:px-4 2xl:text-sm",
                  collapsed ? "py-1.5" : "py-2",
                )
          }
        >
          {item.label}
        </button>
      );
    }

    const linkClass = mobile
      ? cn(
          "flex items-center justify-between py-3.5 text-base font-medium",
          active ? "text-brand-magenta" : "text-brand-navy",
        )
      : cn(
          "whitespace-nowrap rounded-sm px-2 text-xs font-medium transition-all duration-300 2xl:px-2.5 2xl:text-[13px]",
          collapsed ? "py-1.5" : "py-2",
          active
            ? "bg-brand-surface text-brand-navy"
            : "text-brand-navy/70 hover:bg-brand-surface hover:text-brand-navy",
        );

    const arrow = mobile ? (
      <ArrowRight size={16} className="text-brand-teal" aria-hidden="true" />
    ) : null;

    const handleClick = () => {
      if (item.id) setActiveId(item.id);
      closeMenu();
    };
    const content = (
      <>
        {item.label}
        {arrow}
      </>
    );

    if (item.to) {
      return (
        <Link
          to={item.to}
          {...(item.hash ? { hash: item.hash } : {})}
          onClick={handleClick}
          className={linkClass}
        >
          {content}
        </Link>
      );
    }

    if (!isHome && item.href?.startsWith("#")) {
      return (
        <Link to="/" hash={item.href.slice(1)} onClick={handleClick} className={linkClass}>
          {content}
        </Link>
      );
    }

    return (
      <a href={item.href} onClick={handleClick} className={linkClass}>
        {content}
      </a>
    );
  };

  // The executive programme is a focused microsite: no conference navigation here.
  if (!isHome) {
    return (
      <header className="sticky top-0 z-50 border-b border-brand-line/80 bg-white/85 backdrop-blur-xl supports-[backdrop-filter]:bg-white/75">
        <div
          className={cn(
            "shell flex items-center justify-between gap-4 transition-[height] duration-300 ease-out",
            collapsed ? "h-14" : "h-16 lg:h-20",
          )}
        >
          <Link
            to="/"
            hash="home"
            className="flex shrink-0 items-center rounded-sm py-1"
            aria-label="MIPT Meet 2027 home"
          >
            <BrandLockup compact={collapsed} />
          </Link>
          <Link
            to="/"
            hash="home"
            aria-label="Back to conference website"
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-sm bg-brand-magenta px-3 text-xs font-semibold text-white shadow-sm transition hover:bg-brand-magenta/90 sm:px-4 sm:text-sm",
              collapsed ? "py-1.5" : "py-2",
            )}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span className="sm:hidden">Back</span>
            <span className="hidden sm:inline">Back to conference website</span>
          </Link>
        </div>
      </header>
    );
  }

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b border-brand-line/80 bg-white/85 backdrop-blur-xl transition-shadow duration-300 supports-[backdrop-filter]:bg-white/75",
          collapsed && "shadow-sm",
        )}
      >
        <div
          className={cn(
            "shell flex items-center justify-between gap-4 transition-[height] duration-300 ease-out",
            collapsed ? "h-14" : "h-16 lg:h-20",
          )}
        >
          {isHome ? (
            <a
              href="#home"
              onClick={() => setActiveId("home")}
              className="flex shrink-0 items-center rounded-sm py-1"
              aria-label="MIPT Meet 2027 home"
            >
              <BrandLockup compact={collapsed} />
            </a>
          ) : (
            <Link
              to="/"
              hash="home"
              className="flex shrink-0 items-center rounded-sm py-1"
              aria-label="MIPT Meet 2027 home"
            >
              <BrandLockup compact={collapsed} />
            </Link>
          )}

          <nav className="hidden items-center gap-0 xl:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <Fragment key={item.label}>{renderNavItem(item)}</Fragment>
            ))}
          </nav>

          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={openBrochure}
              className="hidden items-center rounded-sm bg-brand-magenta px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-brand-magenta/90 sm:inline-flex"
            >
              Brochure
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-sm border border-brand-line bg-white text-brand-navy transition hover:bg-brand-surface"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <>
            <button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 z-40 bg-brand-navy/20 xl:hidden"
              onClick={closeMenu}
            />
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-brand-line bg-white px-5 pt-3 pb-6 shadow-xl xl:hidden"
            >
              <ul className="flex flex-col divide-y divide-brand-line">
                {navItems.map((item) => (
                  <li key={item.label}>{renderNavItem(item, true)}</li>
                ))}
              </ul>

              <div className="mt-4 border-t border-brand-line pt-4">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-slate">
                  Follow MIPT Meet 2027
                </p>
                <SocialIconLinks />
              </div>
            </nav>
          </>
        ) : null}
      </header>

      {/* ---------------------------------------------------- brochure dialog */}
      <Dialog open={brochureOpen} onOpenChange={setBrochureOpen}>
        <DialogContent className="flex max-h-[calc(100dvh-2rem)] w-[calc(100%-1.5rem)] max-w-xl flex-col gap-0 overflow-hidden rounded-sm border-brand-line p-0 text-white sm:rounded-sm">
          <div className="shrink-0 bg-brand-navy px-6 py-7 sm:px-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-teal-soft/75">
              Conference brochure
            </p>
            <DialogHeader className="mt-2 space-y-2 text-left">
              <DialogTitle className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Official conference details
              </DialogTitle>
              <DialogDescription className="text-sm leading-relaxed text-white/70">
                Download the Concept Note, or explore the full programme, themes, important dates,
                registration fees, conveners, and contacts
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-1 content-start gap-4 overflow-y-auto px-6 py-6 sm:px-10">
            <div className="rounded-sm border border-brand-line bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-sm bg-brand-teal-soft px-3 py-1 text-sm font-bold uppercase tracking-[0.12em] text-brand-teal">
                  Available now
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-brand-navy">
                MIPT Meet 2027 Concept Note
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-brand-slate">
                Conference concept, themes, submission details, and contact information in one
                document
              </p>
              <a
                href={CONCEPT_NOTE}
                download={CONCEPT_NOTE_FILENAME}
                className={cn(ctaPrimary, "mt-4 w-full sm:w-auto")}
              >
                <Download size={16} aria-hidden="true" />
                Download
              </a>
            </div>

            <div className="rounded-sm border border-dashed border-brand-line bg-brand-surface p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-sm bg-brand-magenta-soft px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-magenta">
                  On this page
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-brand-navy">
                MIPT Meet 2027 Brochure
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-brand-slate">
                Publications, eight conference highlights, nine themes, important dates, submission
                guidelines, registration fees, and conference conveners are all covered on this
                website
              </p>
              <a
                href={CONCEPT_NOTE}
                download={CONCEPT_NOTE_FILENAME}
                className={cn(ctaPrimary, "mt-4 w-full sm:w-auto")}
              >
                <Download size={16} aria-hidden="true" />
                Download
              </a>
            </div>
          </div>

          <div className="flex shrink-0 justify-end border-t border-brand-line px-6 py-4 sm:px-10">
            <DialogClose className="inline-flex items-center justify-center rounded-sm border border-brand-line bg-white px-5 py-2.5 text-sm font-semibold text-brand-navy transition hover:bg-brand-surface">
              Close
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ------------------------------------------------------------------- footer */

export function SiteFooter({ variant = "home" }: { variant?: "home" | "executive" }) {
  const isHome = variant === "home";

  return (
    <footer className="border-t border-white/10 bg-brand-navy text-white">
      {isHome ? (
        <div className="shell grid gap-10 py-14 lg:grid-cols-[1.4fr_0.8fr_0.9fr] lg:gap-16 lg:py-16">
          <div>
            <div className="inline-flex items-center gap-4 rounded-sm bg-white px-4 py-3">
              <img
                src={miptLogo}
                alt="MIPT Meet 2027"
                className="h-9 w-auto max-w-[8rem] object-contain"
              />
              <span className="h-8 w-px bg-brand-line" aria-hidden="true" />
              <JubileeCelebration />
              <span className="h-8 w-px bg-brand-line" aria-hidden="true" />
              <img
                src={iitJubilee}
                alt="IIT Kharagpur Platinum Jubilee emblem"
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {CONFERENCE_NAME_SHORT} {JUBILEE_NOTE}
            </p>
            <p className="mt-4 inline-flex items-center rounded-sm border border-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-teal-soft/80">
              {CONFERENCE_DATES} · {CONFERENCE_VENUE}
            </p>
            <div className="mt-6">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                Follow MIPT Meet 2027
              </p>
              <SocialIconLinks tone="dark" />
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">
              Quick links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navItems
                .filter((item) => item.href?.startsWith("#"))
                .map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-white/70 transition hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              <li>
                <Link
                  to="/executive-programme"
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  Executive Programme
                </Link>
              </li>
              <li>
                <a
                  href={CONCEPT_NOTE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  Conference Details (pdf)
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {contactPeople.map((person) => (
                <li key={person.name}>
                  {person.name} ({person.role})
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/50">
            © 2026–2027 MIPT Meet · Indian Institute of Technology Bombay & Indian Institute of
            Technology Kharagpur All rights reserved
          </p>
          {isHome ? (
            <a
              href="#home"
              className="inline-flex w-fit items-center gap-2 rounded-sm border border-white/15 px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
            >
              Back to top
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          ) : (
            <Link
              to="/"
              hash="home"
              className="inline-flex w-fit items-center gap-2 rounded-sm border border-white/15 px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
            >
              Back to conference website
              <ArrowUp size={14} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
