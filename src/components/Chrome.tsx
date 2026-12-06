import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { asset } from "@/lib/site";
import { socials } from "@/components/Socials";
import { GithubMark, LinkedinMark, FacebookMark, YoutubeMark } from "@/components/icons";
import { author } from "@/lib/author";

const FOOTER_ICONS = {
  github: GithubMark,
  linkedin: LinkedinMark,
  youtube: YoutubeMark,
  facebook: FacebookMark,
} as const;

/** Compact icon row for the footer — mirrors the "Connect & Follow" card order. */
const FOOTER_SOCIALS = ["facebook", "linkedin", "youtube", "github"] as const;

const LINKS = [
  { href: "/videos", en: "Videos", bn: "ভিডিও" },
  { href: "/notes", en: "Reviews", bn: "রিভিউ" },
  { href: "/buy", en: "Buy Guide", bn: "বাই গাইড" },
  { href: "/library", en: "Library", bn: "লাইব্রেরি" },
  { href: "/subscribe", en: "Subscribe", bn: "সাবস্ক্রাইব" },
  { href: "/about", en: "About", bn: "পরিচিতি" },
];

/** The field-systems pages keep their own routes; the video-first nav above
    is the channel's front door, and this row stays in the footer. */
const FIELD_LINKS = [
  { href: "/works", en: "Work", bn: "কাজ" },
  { href: "/topics", en: "Topics", bn: "বিষয়" },
  { href: "/expertise", en: "Expertise", bn: "দক্ষতা" },
];

export function Nav({ onSearch }: { onSearch: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t, lang, langSwitchHref } = useI18n();
  const [location] = useLocation();
  const legacySurface =
    /^(?:\/bn)?\/(?:works|topics|library|expertise|notes|about)(?:\/|$)/.test(location);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || legacySurface
          ? "border-b border-ink-700 bg-ink-950/90 shadow-[0_8px_32px_rgba(10,46,26,0.08)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="u-container flex items-center justify-between py-4">
        <Link
          href="/"
          className="group flex min-h-11 min-w-11 items-center gap-3"
          aria-label={`${author.initials} ${author.short} — ${author.name}`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 font-display text-sm font-black text-volt-400 transition-transform group-hover:-rotate-6">
            {author.initials}
          </span>
          {/* Real whitespace between the spans: the visible text must read "AM MONIRUZJAMAN" so it matches the link's accessible name. */} {" "}
          <span className="hidden text-sm font-black tracking-[0.18em] text-ink-50 sm:block">
            {author.short.toUpperCase()}
            <span aria-hidden="true" className="text-signal-400 after:content-['.']" />
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={location.startsWith(l.href) ? "page" : undefined}
              className={`u-eyebrow transition-colors hover:text-ink-50 ${
                location.startsWith(l.href)
                  ? "text-ink-50 after:ml-2 after:inline-block after:h-1 after:w-1 after:rounded-full after:bg-volt-400 after:align-middle after:content-['']"
                  : "text-ink-300"
              }`}
            >
              {t(l.en, l.bn)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onSearch}
            aria-label={t("Search", "অনুসন্ধান")}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-700/15 text-ink-50 transition-colors hover:bg-ink-900 hover:text-ink-50"
          >
            <Search size={15} />
          </button>

          {/* Real link to the mirrored URL: loads the other language's
              prerendered page directly (no SPA re-render, no flash) and is
              crawlable with its hreflang relationship declared. */}
          <a
            href={langSwitchHref}
            hrefLang={lang === "en" ? "bn" : "en"}
            aria-label={`${lang === "en" ? "বাংলা" : "EN"} — ${t("Switch language", "ভাষা পরিবর্তন")}`}
            className="flex min-h-11 items-center rounded-full bg-ink-900 px-5 font-mono text-[11px] font-bold text-ink-50 transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            {lang === "en" ? "বাংলা" : "EN"}
          </a>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={t("Menu", "মেনু")}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-700/15 text-ink-50 lg:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-ink-700 bg-ink-950 lg:hidden" aria-label="Mobile">
          <div className="u-container flex flex-col py-3">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={location.startsWith(l.href) ? "page" : undefined}
                className="u-eyebrow flex min-h-11 items-center text-ink-300 transition-colors hover:text-ink-50"
              >
                {t(l.en, l.bn)}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-ink-700 bg-ink-900 px-5 py-12 sm:px-8 lg:px-12">
      <div className="u-container flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-lg font-black text-ink-50">
            {author.channel.name}{" "}
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-signal-400">
              {author.channel.handle}
            </span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-300">
            {author.channel.tagline}
            <br />
            {author.name} · {author.location}
          </p>
        </div>

        <nav className="flex flex-col text-sm" aria-label="Footer">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex min-h-11 items-center text-ink-300 transition-colors hover:text-ink-50"
            >
              {t(l.en, l.bn)}
            </Link>
          ))}
          {FIELD_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex min-h-11 items-center text-ink-300 transition-colors hover:text-ink-50"
            >
              {t(l.en, l.bn)}
            </Link>
          ))}
          <a
            href={author.supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center text-ink-300 transition-colors hover:text-volt-400"
          >
            {t("Join (memberships)", "জয়েন (মেম্বারশিপ)")}
          </a>
        </nav>

        <div className="flex flex-col text-sm">
          <a
            href={`mailto:${author.email}`}
            className="flex min-h-11 items-center text-ink-300 transition-colors hover:text-ink-50"
          >
            {author.email}
          </a>
          <a
            href={asset("feed.xml")}
            className="flex min-h-11 items-center text-ink-300 transition-colors hover:text-ink-50"
          >
            {t("Writing feed (Atom)", "লেখার ফিড (Atom)")}
          </a>
          <div className="flex flex-wrap gap-x-5">
            {socials.map(({ key, label, href }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center text-ink-300 transition-colors hover:text-ink-50"
              >
                {label}
              </a>
            ))}
          </div>
          {/* Recognisable platform marks — same URLs as the text links above. */}
          <div className="flex items-center gap-2.5">
            {FOOTER_SOCIALS.map((key) => {
              const s = socials.find((x) => x.key === key)!;
              const Icon = FOOTER_ICONS[key];
              return (
                <a
                  key={key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-600 text-ink-300 transition-colors hover:border-signal-500 hover:bg-white hover:text-ink-50"
                >
                  <Icon size={15} />
                </a>
              );
            })}
          </div>
          <p className="text-xs text-ink-400">
            © {new Date().getFullYear()} {author.name} ·{" "}
            {t("Video-first channel hub", "ভিডিও-প্রথম চ্যানেল হাব")}
          </p>
        </div>
      </div>
    </footer>
  );
}
