import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Search, Menu, X } from "lucide-react";
import { Link } from "@/components/LocalLink";
import { rememberLang, useI18n } from "@/lib/i18n";
import { splitLangPath } from "@/lib/lang-url";
import { snapshotYear } from "@/lib/data";
import { asset } from "@/lib/site";
import { socials } from "@/components/Socials";
import { GithubMark, LinkedinMark, FacebookMark, YoutubeMark } from "@/components/icons";
import { ThemeToggle } from "@/components/ThemeToggle";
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
  { href: "/works", en: "Work", bn: "কাজ" },
  { href: "/topics", en: "Topics", bn: "বিষয়" },
  { href: "/library", en: "Library", bn: "লাইব্রেরি" },
  { href: "/blog", en: "Blog", bn: "ব্লগ" },
  { href: "/expertise", en: "Expertise", bn: "দক্ষতা" },
  { href: "/notes", en: "Writing", bn: "লেখা" },
  { href: "/about", en: "About", bn: "পরিচিতি" },
];

export function Nav({ onSearch }: { onSearch: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t, lang, langSwitchHref } = useI18n();
  const [location] = useLocation();
  // Compare without the /bn prefix, or no Bangla page would ever be "current".
  const { clean } = splitLangPath(location);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-forest-200 bg-cream-100/90 shadow-[0_8px_32px_rgba(10,46,26,0.08)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="u-container flex items-center justify-between py-4">
        <Link
          href="/"
          className="group flex min-h-11 min-w-11 items-center gap-3"
          aria-label={`${author.initials} ${author.short} — ${author.name}`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest-900 font-serif text-sm font-black text-gold-400 transition-transform group-hover:-rotate-6">
            {author.initials}
          </span>
          {/* Real whitespace between the spans: the visible text must read "AM MONIRUZJAMAN" so it matches the link's accessible name. */}{" "}
          <span className="hidden text-sm font-black tracking-[0.18em] text-forest-900 sm:block">
            {author.short.toUpperCase()}
            <span aria-hidden="true" className="text-gold-500 after:content-['.']" />
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={clean.startsWith(l.href) ? "page" : undefined}
              className={`u-eyebrow transition-colors hover:text-forest-900 ${
                clean.startsWith(l.href)
                  ? "text-forest-900 after:ml-2 after:inline-block after:h-1 after:w-1 after:rounded-full after:bg-gold-400 after:align-middle after:content-['']"
                  : "text-moss-500"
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
            className="flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/15 text-forest-900 transition-colors hover:bg-forest-900 hover:text-cream-100"
          >
            <Search size={15} />
          </button>

          <ThemeToggle />

          {/* Real link to the mirrored URL: loads the other language's
              prerendered page directly (no SPA re-render, no flash) and is
              crawlable with its hreflang relationship declared. */}
          <a
            href={langSwitchHref}
            onClick={() => rememberLang(lang === "en" ? "bn" : "en")}
            hrefLang={lang === "en" ? "bn" : "en"}
            aria-label={`${lang === "en" ? "বাংলা" : "EN"} — ${t("Switch language", "ভাষা পরিবর্তন")}`}
            className="flex min-h-11 items-center rounded-full bg-forest-900 px-5 font-mono text-[11px] font-bold text-cream-100 transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            {lang === "en" ? "বাংলা" : "EN"}
          </a>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={t("Menu", "মেনু")}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/15 text-forest-900 lg:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-forest-200 bg-cream-100 lg:hidden" aria-label="Mobile">
          <div className="u-container flex flex-col py-3">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={clean.startsWith(l.href) ? "page" : undefined}
                className="u-eyebrow flex min-h-11 items-center text-moss-500 transition-colors hover:text-forest-900"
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
    <footer className="border-t border-forest-200 bg-cream-50 px-5 py-12 sm:px-8 lg:px-12">
      <div className="u-container flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-sm">
          <p className="font-serif text-lg font-black text-forest-900">
            {t(author.name, author.nameBn)}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-moss-500">
            {t(author.role, author.roleBn)} · {t(author.org, author.orgBn)}
            <br />
            {t(author.location, author.locationBn)}
          </p>
        </div>

        <nav className="flex flex-col text-sm" aria-label={t("Footer", "পাদটীকা")}>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex min-h-11 items-center text-moss-500 transition-colors hover:text-forest-900"
            >
              {t(l.en, l.bn)}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col text-sm">
          <a
            href={`mailto:${author.email}`}
            className="flex min-h-11 items-center text-moss-500 transition-colors hover:text-forest-900"
          >
            {author.email}
          </a>
          <a
            href={`tel:${author.phone}`}
            className="flex min-h-11 items-center text-moss-500 transition-colors hover:text-forest-900"
          >
            <span className="sr-only">{t("Phone", "ফোন")}: </span>
            {t(author.phoneDisplay, author.phoneDisplayBn)}
          </a>
          <a
            href={asset("feed.xml")}
            className="flex min-h-11 items-center text-moss-500 transition-colors hover:text-forest-900"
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
                className="flex min-h-11 items-center text-moss-500 transition-colors hover:text-forest-900"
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
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-forest-300 text-moss-500 transition-colors hover:border-forest-500 hover:bg-white hover:text-forest-900"
                >
                  <Icon size={15} />
                </a>
              );
            })}
          </div>
          <p className="text-xs text-moss-400">
            © {snapshotYear} {t(author.name, author.nameBn)} ·{" "}
            {t("Personal portfolio", "ব্যক্তিগত পোর্টফোলিও")}
          </p>
        </div>
      </div>
    </footer>
  );
}
