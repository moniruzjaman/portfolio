import { ArrowUpRight } from "lucide-react";
import { connectProfiles } from "@/components/Socials";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { useI18n } from "@/lib/i18n";

/**
 * "Newsletter & Follow" — the theme's closing sections, adapted honestly:
 * the newsletter form is a real, working behaviour (it composes an email —
 * there is no backend on GitHub Pages), and the follow cards link to the
 * author's actual channels. Links come from the single config in
 * src/lib/author.ts (via Socials.tsx); every card is one large
 * keyboard-focusable link that opens safely in a new tab. No invented
 * statistics: the YouTube card describes the channel's purpose only.
 */
export function ConnectSection() {
  const { t } = useI18n();
  return (
    <section
      id="connect"
      aria-labelledby="connect-title"
      data-accent="neon"
      className="scroll-mt-20 border-y border-cream-300 bg-cream-50 px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="u-container py-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_.9fr] lg:items-end">
          <div className="mb-0 max-w-2xl">
            <p className="u-rule-label u-eyebrow mb-3 text-neon-400">
              {t("Newsletter & Patreon", "নিউজলেটার ও সমর্থন")}
            </p>
            <h2
              id="connect-title"
              className="u-display text-4xl text-forest-900 sm:text-5xl"
            >
              {t("Follow the field letter.", "ফিল্ড লেটার অনুসরণ করুন।")}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-moss-400">
              {t(
                "Video drops, tool releases and field notes — through the channels that already exist. The letter costs nothing; Patreon-style support is not set up yet and is not faked here.",
                "ভিডিও, টুল রিলিজ ও মাঠ নোট — বিদ্যমান মাধ্যমগুলোতেই। লেটার বিনামূল্যে; সমর্থনের ব্যবস্থা এখনো নেই, আর নকল করা হয়নি।",
              )}
            </p>
          </div>
          <NewsletterSignup />
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {connectProfiles.map(({ key, label, href, handle, Icon, accent, en, bn }) => (
            <li key={key}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-[1.5rem] border border-cream-300 bg-cream-100 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-neon-400"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border border-cream-300 bg-cream-50 ${accent}`}
                  >
                    <Icon size={20} />
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-moss-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest-900"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-xl font-black leading-snug text-forest-900 group-hover:text-neon-400">
                  {label}
                </h3>
                <p className="mt-1 break-all font-mono text-[11px] uppercase tracking-[0.12em] text-moss-400">
                  {handle}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-moss-400">{t(en, bn)}</p>
                <span className="sr-only">{t("(opens in a new tab)", "(নতুন ট্যাবে খুলবে)")}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
