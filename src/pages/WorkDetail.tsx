import { useRoute } from "wouter";
import { Link } from "@/components/LocalLink";
import { ArrowLeft, ExternalLink, Globe } from "lucide-react";
import { GithubMark } from "@/components/icons";
import {
  bySlug,
  brandOf,
  endpointsOf,
  CHANNEL_LABEL,
  CHANNEL_COLOR,
  relativeDate,
  type Channel,
} from "@/lib/data";
import { BrandMark } from "@/components/AppCard";
import { QrCode } from "@/components/QrCode";
import {
  AUDIENCE_BLURB,
  AUDIENCE_LABEL,
  audiencesOf,
  isLaunchable,
  notesFor,
  summaryFor,
  titleFor,
  typeOf,
  TYPE_LABEL,
} from "@/lib/curation";
import { notes, noteText } from "@/content/notes";
import { FLAGSHIPS } from "@/content/flagships";
import { FlagshipStory, Screenshot } from "@/components/FlagshipStory";
import { PageHeader, Chip } from "@/components/Section";
import { useI18n } from "@/lib/i18n";
import { NotFound } from "./NotFound";

export default function WorkDetail() {
  const { t, lang } = useI18n();
  // The route is mirrored under /bn (see App.tsx) — match the prefix the URL
  // actually carries, otherwise a bn URL would resolve to Not Found.
  const [, params] = useRoute(`/${lang === "bn" ? "bn/" : ""}works/:slug`);
  const repo = params ? bySlug(params.slug) : undefined;

  if (!repo) return <NotFound />;

  const brand = brandOf(repo);
  const endpoints = endpointsOf(repo);
  const title = titleFor(repo, lang);
  const summary = summaryFor(repo, lang);
  const notesText = notesFor(repo, lang);
  const audiences = audiencesOf(repo);
  const flagship = FLAGSHIPS[repo.name];
  const launchable = isLaunchable(repo);

  const related = notes
    .filter((n) =>
      n.expertise.some(
        (e) =>
          repo.channels.some((c) => c.includes(e.split("-")[0])) ||
          n.tags.some((tag) => `${repo.name} ${repo.title}`.toLowerCase().includes(tag)),
      ),
    )
    .slice(0, 3);

  return (
    <>
      <PageHeader
        lang={lang}
        eyebrowEn={repo.name}
        eyebrowBn={repo.name}
        titleEn={title}
        titleBn={title}
        ledeEn={summary || undefined}
        ledeBn={summary || undefined}
      />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="u-container grid gap-10 lg:grid-cols-[1fr_300px]">
          <div className="min-w-0">
            <Link
              href="/works"
              className="mb-4 inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-moss-500 transition-colors hover:text-forest-900"
            >
              <ArrowLeft size={13} /> {t("All works", "সব কাজ")}
            </Link>

            <div
              className="relative mb-8 flex items-center gap-5 overflow-hidden rounded-2xl p-6"
              style={{ background: brand.color, color: brand.fg }}
            >
              <div className="relative">
                <BrandMark brand={brand} size={72} radius={18} />
              </div>
              <div className="relative min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-90">
                  {endpoints[0]?.label ?? repo.name}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] opacity-75">
                  {brand.derived
                    ? t(
                        "Colour assigned — app publishes no brand colour",
                        "রং নির্ধারিত — অ্যাপটি নিজস্ব রং প্রকাশ করে না",
                      )
                    : t("Brand colour from the app itself", "অ্যাপের নিজস্ব ব্র্যান্ড রং")}
                </p>
              </div>
            </div>

            {flagship ? (
              <Screenshot shot={flagship.shot} />
            ) : (
              <figure className="mb-8 overflow-hidden rounded-2xl border border-forest-300 bg-cream-200">
                {brand.image || brand.icon ? (
                  <img
                    src={brand.image || brand.icon}
                    alt={t(
                      `${title} — ${brand.image ? "Open Graph social preview" : "app icon preview"}`,
                      `${title} — ${brand.image ? "সামাজিক শেয়ার প্রিভিউ" : "অ্যাপ আইকন প্রিভিউ"}`,
                    )}
                    width={1200}
                    height={628}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="aspect-[1.91/1] w-full object-cover"
                    onError={(e) => (e.currentTarget.closest("figure")!.style.display = "none")}
                  />
                ) : (
                  <div
                    className="flex aspect-[1.91/1] items-center gap-6 px-8 py-10 text-cream-100"
                    style={{ background: `linear-gradient(125deg, ${brand.color}, #0b2e20 72%, #b88636)` }}
                  >
                    <BrandMark brand={brand} size={84} radius={22} />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-75">PROJECT PREVIEW</p>
                      <h2 className="mt-3 font-serif text-2xl font-black leading-tight sm:text-4xl">{title}</h2>
                      {summary && <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-90">{summary}</p>}
                    </div>
                  </div>
                )}
                <figcaption className="px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-moss-500">
                  {brand.image ? "Published Open Graph image" : brand.icon ? "App icon preview — add og:image to the project for a full social card" : "Portfolio-generated project preview — add og:image to the project for a full social card"}
                </figcaption>
              </figure>
            )}

            <div className="mb-6 flex flex-wrap items-center gap-2">
              <Chip>{TYPE_LABEL[typeOf(repo)][lang]}</Chip>
              {audiences.map((a) => (
                <span key={a} title={AUDIENCE_BLURB[a][lang]}>
                  <Chip color="var(--color-gold-400)">{AUDIENCE_LABEL[a][lang]}</Chip>
                </span>
              ))}
            </div>

            {notesText && (
              <p className="border-l-2 border-gold-400 pl-5 text-lg leading-relaxed text-moss-500">
                {notesText}
              </p>
            )}

            {flagship && <FlagshipStory story={flagship} />}

            <div className="mt-10 flex flex-wrap gap-3">
              {(repo.live ?? repo.customDomain) && (
                <a
                  href={(repo.live ?? repo.customDomain)!}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-5 py-2.5 text-sm font-bold text-cream-100 transition-transform hover:-translate-y-0.5"
                >
                  <Globe size={15} />{" "}
                  {launchable ? t("Launch app", "অ্যাপ চালু করুন") : t("Open", "খুলুন")}{" "}
                  <ExternalLink size={12} />
                </a>
              )}
              {repo.pages && (
                <a
                  href={repo.pages}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-forest-900/25 px-5 py-2.5 text-sm font-bold text-forest-900 transition-colors hover:bg-white"
                >
                  <Globe size={15} /> GitHub Pages <ExternalLink size={12} />
                </a>
              )}
              <a
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-forest-900/25 px-5 py-2.5 text-sm font-bold text-forest-900 transition-colors hover:bg-white"
              >
                <GithubMark size={15} /> {t("Source", "সোর্স")}
              </a>
            </div>

            {related.length > 0 && (
              <div className="mt-16">
                <p className="u-eyebrow mb-5 text-gold-500">
                  {t("Related field notes", "সম্পর্কিত মাঠ নোট")}
                </p>
                <div className="space-y-3">
                  {related.map((n) => (
                    <Link
                      key={n.slug}
                      href={`/notes/${n.slug}`}
                      className="block rounded-2xl border border-forest-400 bg-white p-5 transition-colors hover:border-forest-300"
                    >
                      <h3 className="font-serif text-lg font-black text-forest-900">
                        {noteText(n, lang).title}
                      </h3>
                      <p className="mt-1 text-sm text-moss-500">{noteText(n, lang).summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-forest-300 bg-white p-6">
              <p className="u-eyebrow mb-5 text-moss-400">
                {t("Repository detail", "রিপোজিটরি তথ্য")}
              </p>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-moss-400">
                    {t("Deployed on", "ডিপ্লয়মেন্ট")}
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {repo.channels.map((c: Channel) => (
                      <Chip key={c} color={CHANNEL_COLOR[c]}>
                        {CHANNEL_LABEL[c][lang]}
                      </Chip>
                    ))}
                  </dd>
                </div>
                {repo.language && (
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-moss-400">
                      {t("Language", "ভাষা")}
                    </dt>
                    <dd className="mt-1 font-bold text-forest-900">{repo.language}</dd>
                  </div>
                )}
                {repo.createdAt && (
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-moss-400">
                      {t("Started", "শুরু")}
                    </dt>
                    <dd className="mt-1 font-bold text-forest-900">
                      {relativeDate(repo.createdAt, lang)}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-moss-400">
                    {t("Last push", "সর্বশেষ আপডেট")}
                  </dt>
                  <dd className="mt-1 font-bold text-forest-900">
                    {relativeDate(repo.pushedAt, lang)}
                  </dd>
                </div>
                {repo.topics.length > 0 && (
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-moss-400">
                      {t("Topics", "বিষয়")}
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {repo.topics.map((tp) => (
                        <Chip key={tp}>{tp}</Chip>
                      ))}
                    </dd>
                  </div>
                )}
                {endpoints.length > 0 && (
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-moss-400">
                      {t("Addresses", "ঠিকানা")}
                    </dt>
                    <dd className="mt-2 space-y-2">
                      {endpoints.map((e) => (
                        <a
                          key={e.url}
                          href={e.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex min-h-11 items-center justify-between gap-2 break-all rounded-lg border border-forest-300 px-3 py-2 font-mono text-xs text-forest-600 hover:border-forest-500 hover:text-forest-900"
                        >
                          <span>
                            <span className="block text-[9px] uppercase tracking-[0.14em] text-moss-500">
                              {CHANNEL_LABEL[e.channel][lang]}
                            </span>
                            {e.label}
                          </span>
                          <ExternalLink size={12} aria-hidden="true" className="shrink-0" />
                        </a>
                      ))}
                    </dd>
                  </div>
                )}
                {launchable && endpoints[0] && (
                  <div>
                    <dt className="sr-only">{t("Open on a phone", "ফোনে খুলুন")}</dt>
                    <dd>
                      <QrCode url={endpoints[0].url} name={title} />
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-moss-400">
              {t(
                "Dates, addresses and languages come from the GitHub API through a scheduled workflow. The descriptions are written by hand.",
                "তারিখ, ঠিকানা ও ভাষার তথ্য নির্ধারিত ওয়ার্কফ্লোতে গিটহাব এপিআই থেকে আসে। বর্ণনাগুলো হাতে লেখা।",
              )}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
