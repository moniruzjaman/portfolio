import { SubscribePanel } from "@/components/SubscribePanel";
import { PageHeader } from "@/components/Section";
import { socials } from "@/components/Socials";
import { useI18n } from "@/lib/i18n";
import { author } from "@/lib/author";

/**
 * Block 5 — Newsletter & support, on its own route.
 * The panel is shared with the Home block so the two can never drift.
 */
export default function Subscribe() {
  const { t, lang } = useI18n();

  return (
    <>
      <PageHeader
        eyebrowEn={`${author.channel.name} · ${author.channel.handle}`}
        eyebrowBn={`${author.channel.name} · ${author.channel.handle}`}
        titleEn="Newsletter & support"
        titleBn="নিউজলেটার ও সাপোর্ট"
        ledeEn="Follow the channel for the videos, the feed for the long-form — and support the field tests if they earn it."
        ledeBn="ভিডিওর জন্য চ্যানেল ফলো করুন, লম্বা লেখার জন্য ফিড — আর মাঠ পরীক্ষাগুলো সহায়ক মনে হলে সাপোর্ট করুন।"
        lang={lang}
      />

      <section aria-label={t("Newsletter and support", "নিউজলেটার ও সাপোর্ট")} className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="u-container">
          <SubscribePanel />

          <div className="mt-14 border-t border-ink-700 pt-10">
            <p className="u-eyebrow mb-5 text-ink-400">{t("Everywhere else", "অন্যান্য মাধ্যম")}</p>
            <div className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink-600 bg-ink-900 px-5 text-sm font-bold text-ink-50 transition-colors hover:border-signal-400 hover:text-signal-400"
                >
                  <s.Icon size={15} aria-hidden="true" /> {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
