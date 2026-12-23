import type { Flagship } from "@/content/flagships";
import { useI18n } from "@/lib/i18n";
import { asset } from "@/lib/site";

/** The app's own screen, captured from its published code and served from this site. */
export function Screenshot({ shot }: { shot: Flagship["shot"] }) {
  const { lang } = useI18n();
  return (
    <figure className="mb-8">
      <img
        src={asset(`shots/${shot.file}-1280.webp`)}
        srcSet={`${asset(`shots/${shot.file}-640.webp`)} 640w, ${asset(`shots/${shot.file}-1280.webp`)} 1280w`}
        sizes="(min-width: 1024px) 800px, 100vw"
        alt={shot.alt[lang]}
        width={1280}
        height={800}
        loading="lazy"
        decoding="async"
        className="aspect-[8/5] w-full rounded-2xl border border-forest-300 bg-cream-200 object-cover"
      />
      {shot.caption && (
        <figcaption className="mt-3 text-xs text-moss-500">{shot.caption[lang]}</figcaption>
      )}
    </figure>
  );
}

/** Problem, users, what it does, and results once the owner has supplied them. */
export function FlagshipStory({ story }: { story: Flagship }) {
  const { t, lang } = useI18n();
  const heading = "font-serif text-xl font-black text-forest-900";
  return (
    <div className="space-y-8 text-moss-500">
      <section>
        <h2 className={heading}>{t("The problem", "সমস্যা")}</h2>
        <p className="mt-2 leading-relaxed">{story.problem[lang]}</p>
      </section>
      <section>
        <h2 className={heading}>{t("Who it is for", "কাদের জন্য")}</h2>
        <p className="mt-2 leading-relaxed">{story.users[lang]}</p>
      </section>
      <section>
        <h2 className={heading}>{t("What it does", "যা করে")}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-gold-500">
          {story.does.map((d) => (
            <li key={d.en}>{d[lang]}</li>
          ))}
        </ul>
      </section>
      {story.results && story.results.length > 0 && (
        <section>
          <h2 className={heading}>{t("Results", "ফলাফল")}</h2>
          <dl className="mt-3 grid gap-4 sm:grid-cols-3">
            {story.results.map((r) => (
              <div key={r.en}>
                <dt className="text-sm">{r[lang]}</dt>
                <dd className="font-serif text-3xl font-black text-forest-900">{r.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {story.status && (
        <p className="border-l-2 border-gold-400 pl-5 font-bold text-forest-900">
          {story.status[lang]}
        </p>
      )}
    </div>
  );
}
