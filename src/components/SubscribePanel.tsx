import { useEffect, useMemo, useState } from "react";
import { Bell, Heart, MailCheck, Rss } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { author } from "@/lib/author";
import { asset } from "@/lib/site";

/**
 * Newsletter & support — brief block 5.
 *
 * The email field is the typewriter slot from the brief: its PLACEHOLDER
 * rotates through prompts, typed and deleted character by character, honouring
 * prefers-reduced-motion (which gets a static prompt instead).
 *
 * Honesty notes (design-system §7): there is no mailing-list backend in this
 * static, zero-credential site, so the primary action opens YouTube's own
 * subscribe confirmation for the channel (`?sub_confirmation=1`) — the real
 * notification pipe every new video already feeds. The writing dispatch is the
 * Atom feed the site already ships. Support routes to the channel's own
 * membership programme (author.supportUrl) — no invented tiers or prices.
 */

const SUBSCRIBE_CONFIRM = `${author.channel.url}?sub_confirmation=1`;

export function SubscribePanel() {
  const { t, lang } = useI18n();
  const reduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  const prompts =
    lang === "bn"
      ? ["আপনার@ইমেল.কম", "প্রতি ভিডিও, একটি বার্তা", "নো স্প্যাম — শুধু মাঠ"]
      : ["you@example.com", "one dispatch per video", "no spam — just the field"];

  const [placeholder, setPlaceholder] = useState(prompts[0]);

  useEffect(() => {
    if (reduced) {
      setPlaceholder(prompts[0]);
      return;
    }
    let prompt = 0;
    let char = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const text = prompts[prompt];
      if (!deleting) {
        char++;
        setPlaceholder(text.slice(0, char));
        if (char === text.length) {
          deleting = true;
          timer = setTimeout(tick, 1600);
          return;
        }
      } else {
        char--;
        setPlaceholder(text.slice(0, char));
        if (char === 0) {
          deleting = false;
          prompt = (prompt + 1) % prompts.length;
        }
      }
      timer = setTimeout(tick, deleting ? 35 : 75);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
    // prompts is language-dependent; re-run when the language flips.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, reduced]);

  const openSubscribe = () => {
    window.open(SUBSCRIBE_CONFIRM, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_.95fr]">
      {/* newsletter */}
      <div>
        <p className="u-eyebrow mb-3 text-accent-live">{t("The dispatch", "ডিসপ্যাচ")}</p>
        <h3 className="font-display text-3xl font-black uppercase leading-[1.02] text-ink-50 sm:text-4xl">
          {t("Every video,", "প্রতিটি ভিডিও,")}{" "}
          <span className="text-signal-400">{t("no algorithm.", "কোনো অ্যালগরিদম নয়।")}</span>
        </h3>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-300">
          {t(
            "Subscribing on YouTube is the newsletter: the channel notifies you the moment a video is out. Long-form reviews land in the writing feed — plain RSS, no lock-in.",
            "ইউটিউবে সাবস্ক্রাইবই নিউজলেটার: ভিডিও প্রকাশের মুহূর্তেই চ্যানেল আপনাকে জানাবে। লম্বা রিভিউ আসে লেখার ফিডে — খোলা RSS, কোনো লক-ইন নেই।",
          )}
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="dispatch-email">
            {t("Email address", "ইমেল ঠিকানা")}
          </label>
          <input
            id="dispatch-email"
            type="email"
            autoComplete="email"
            placeholder={placeholder}
            className="min-h-12 w-full rounded-xl border border-ink-600 bg-ink-900 px-4 font-mono text-sm text-ink-50 placeholder:text-ink-400 focus:border-signal-400 focus:outline-none sm:max-w-xs"
          />
          <button
            onClick={openSubscribe}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-volt-400 px-6 font-bold text-ink-950 transition-transform hover:-translate-y-0.5"
          >
            <Bell size={16} aria-hidden="true" />
            {t("Notify me", "জানান আমাকে")}
          </button>
        </div>

        <a
          href={asset("feed.xml")}
          className="mt-4 inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-300 transition-colors hover:text-azure-400"
        >
          <Rss size={13} aria-hidden="true" /> {t("Writing feed (Atom)", "লেখার ফিড (Atom)")}
        </a>
      </div>

      {/* support */}
      <div className="rounded-2xl border border-ink-600 bg-ink-900 p-6 sm:p-8">
        <p className="u-eyebrow mb-3 text-volt-400">{t("Support the channel", "চ্যানেল সাপোর্ট")}</p>
        <h3 className="font-display text-2xl font-black text-ink-50">
          {t("Keep the field tests running", "মাঠ পরীক্ষা চালু রাখুন")}
        </h3>
        <ul className="mt-6 space-y-4">
          <li>
            <a
              href={SUBSCRIBE_CONFIRM}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-11 items-start gap-4 rounded-xl border border-ink-700 p-4 transition-colors hover:border-signal-400"
            >
              <MailCheck size={18} aria-hidden="true" className="mt-0.5 text-signal-400" />
              <span>
                <span className="block font-bold text-ink-50">
                  {t("Follow — free", "ফলো — ফ্রি")}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-300">
                  {t(
                    "The most valuable currency: watch time and honest comments.",
                    "সবচেয়ে দামি মুদ্রা: দেখার সময় আর সৎ মন্তব্য।",
                  )}
                </span>
              </span>
            </a>
          </li>
          <li>
            <a
              href={author.supportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-11 items-start gap-4 rounded-xl border border-ink-700 p-4 transition-colors hover:border-volt-400"
            >
              <Heart size={18} aria-hidden="true" className="mt-0.5 text-volt-400" />
              <span>
                <span className="block font-bold text-ink-50">
                  {t("Join — membership", "জয়েন — মেম্বারশিপ")}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-300">
                  {t(
                    "Channel memberships fund gear for field tests. Tiers and perks live on YouTube.",
                    "চ্যানেল মেম্বারশিপ মাঠ পরীক্ষার গিয়ার যোগায়। টিয়ার ও সুবিধা ইউটিউবে দেখুন।",
                  )}
                </span>
              </span>
            </a>
          </li>
          <li>
            <a
              href={`mailto:${author.email}?subject=${encodeURIComponent("Field test request")}`}
              className="group flex min-h-11 items-start gap-4 rounded-xl border border-ink-700 p-4 transition-colors hover:border-azure-400"
            >
              <MailCheck size={18} aria-hidden="true" className="mt-0.5 text-azure-400" />
              <span>
                <span className="block font-bold text-ink-50">
                  {t("Commission a review", "রিভিউ কমিশন করুন")}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-300">
                  {author.email}
                </span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
