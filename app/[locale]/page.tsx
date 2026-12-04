import Link from "next/link";
import { resolveLocale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import { makeMetadata } from "@/lib/meta";
import {
  commonModules,
  countries,
  cuts,
  masterclasses,
} from "@/lib/data";
import { getStatus } from "@/lib/format";
import MasterclassCard from "@/components/MasterclassCard";
import FashionArtwork from "@/components/FashionArtwork";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollReveal from "@/components/ScrollReveal";

export const generateMetadata = makeMetadata("home");
export const revalidate = 3600;

const featuredCuts = ([
    { id: "corset", artwork: "corset" },
    { id: "princess", artwork: "pattern" },
    { id: "wedding", artwork: "dress" },
  ] as const).flatMap((item) => {
  const cut = cuts.find((candidate) => candidate.id === item.id);
  return cut ? [{ ...item, cut }] : [];
});

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const next = masterclasses
    .filter((m) => getStatus(m) !== "past")
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, 3);

  return (
    <>
      <ScrollProgress />

      <section className="fashion-hero">
        <div className="wrap fashion-hero-layout">
          <div className="fashion-hero-copy">
            <p className="fashion-kicker">{t.home.eyebrow}</p>
            <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
              {t.slogan}
            </h1>
            <p className="font-display text-xl italic text-brand sm:text-2xl">
              {t.baseline}
            </p>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {t.home.heroText}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href={`/${locale}/academy`} className="btn btn-primary">
                {t.home.heroCta}
              </Link>
              <Link
                href={`/${locale}/masterclasses`}
                className="btn btn-outline"
              >
                {t.home.masterclassCta}
              </Link>
            </div>
            <a className="fashion-scroll-hint" href="#savoir-faire">
              <span aria-hidden="true" className="fashion-scroll-line" />
              {t.home.scrollLabel}
            </a>
          </div>

          <ScrollReveal className="fashion-hero-visual">
            <div className="fashion-hero-art">
              <FashionArtwork kind="portrait" />
              <div className="fashion-art-stamp">
                <span>FFE</span>
                <span>{t.home.heroArtLabel}</span>
              </div>
              <div className="fashion-art-caption">
                <span>01 / 03</span>
                <span>{t.home.heroArtCaption}</span>
              </div>
            </div>
            <span className="fashion-side-note" aria-hidden="true">
              FABIO FASHION EMPIRE · COUTURE
            </span>
          </ScrollReveal>
        </div>
      </section>

      <section
        id="savoir-faire"
        className="bg-white py-20 sm:py-28"
        aria-labelledby="craft-title"
      >
        <div className="wrap fashion-craft-layout">
          <ScrollReveal className="fashion-craft-art">
            <div className="fashion-art-frame">
              <FashionArtwork kind="corset" />
              <span className="fashion-art-index">01</span>
            </div>
            <p className="fashion-image-caption">{t.home.modulesLabel}</p>
          </ScrollReveal>

          <div className="flex flex-col gap-7">
            <ScrollReveal>
              <p className="fashion-kicker">{t.home.craftEyebrow}</p>
              <h2
                id="craft-title"
                className="mt-4 max-w-xl font-display text-4xl font-bold leading-tight sm:text-5xl"
              >
                {t.home.craftTitle}
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                {t.home.craftText}
              </p>
            </ScrollReveal>

            <ol className="fashion-steps">
              {t.home.craftSteps.map((step, index) => (
                <li key={step.title}>
                  <ScrollReveal delay={index * 0.08}>
                    <span className="fashion-step-number">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {step.text}
                      </p>
                    </div>
                  </ScrollReveal>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap gap-2 pt-1">
              {commonModules.slice(0, 5).map((module) => (
                <span className="fashion-technique-chip" key={module[locale]}>
                  {module[locale]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="fashion-lookbook"
        aria-labelledby="lookbook-title"
      >
        <div className="wrap flex flex-col gap-10 sm:gap-14">
          <ScrollReveal className="fashion-lookbook-heading">
            <div>
              <p className="fashion-kicker fashion-kicker-light">
                {t.home.lookbookEyebrow}
              </p>
              <h2
                id="lookbook-title"
                className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-6xl"
              >
                {t.home.lookbookTitle}
              </h2>
            </div>
            <p className="max-w-md leading-relaxed text-veil">
              {t.home.lookbookText}
            </p>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredCuts.map((item, index) => (
              <ScrollReveal
                className="fashion-lookbook-card"
                delay={index * 0.1}
                key={item.cut.id}
              >
                <div className="fashion-lookbook-art">
                  <FashionArtwork kind={item.artwork} />
                  <span className="fashion-lookbook-number">
                    0{index + 1}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3 pt-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-veil/70">
                      {t.catalogue.categories[item.cut.category]}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold">
                      {item.cut.name[locale]}
                    </h3>
                  </div>
                  <span aria-hidden="true" className="fashion-card-arrow">
                    ↗
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <p className="fashion-lookbook-note">{t.home.lookbookNote}</p>
          <Link
            href={`/${locale}/catalogue`}
            className="fashion-text-link self-start"
          >
            {t.home.lookbookCta}
            <span aria-hidden="true"> ↗</span>
          </Link>
        </div>
      </section>

      <section
        className="bg-atelier py-20 sm:py-28"
        aria-labelledby="academy-title"
      >
        <div className="wrap flex flex-col gap-10">
          <ScrollReveal className="max-w-3xl">
            <p className="fashion-kicker">{t.home.programEyebrow}</p>
            <h2
              id="academy-title"
              className="mt-4 font-display text-4xl font-bold sm:text-5xl"
            >
              {t.home.waysTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              {t.home.programText}
            </p>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-2">
            <ScrollReveal className="fashion-program-card">
              <span className="fashion-program-index">A</span>
              <h3 className="font-display text-3xl font-bold">
                {t.home.longTitle}
              </h3>
              <p className="max-w-lg leading-relaxed text-muted">
                {t.home.longText}
              </p>
              <Link
                href={`/${locale}/academy`}
                className="btn btn-outline mt-auto"
              >
                {t.home.learnMore}
              </Link>
            </ScrollReveal>
            <ScrollReveal
              className="fashion-program-card fashion-program-card-accent"
              delay={0.1}
            >
              <span className="fashion-program-index">B</span>
              <h3 className="font-display text-3xl font-bold">
                {t.home.masterTitle}
              </h3>
              <p className="max-w-lg leading-relaxed">
                {t.home.masterText}
              </p>
              <Link
                href={`/${locale}/masterclasses`}
                className="btn btn-light mt-auto"
              >
                {t.home.learnMore}
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section
        className="bg-white py-20 sm:py-28"
        aria-labelledby="masterclasses-title"
      >
        <div className="wrap flex flex-col gap-8">
          <ScrollReveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="fashion-kicker">{t.home.nextEyebrow}</p>
              <h2
                id="masterclasses-title"
                className="mt-3 font-display text-4xl font-bold sm:text-5xl"
              >
                {t.home.nextTitle}
              </h2>
            </div>
            <Link
              href={`/${locale}/masterclasses`}
              className="font-semibold text-brand underline underline-offset-4"
            >
              {t.ui.seeAll}
            </Link>
          </ScrollReveal>
          {next.length ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {next.map((m, index) => (
                <ScrollReveal delay={index * 0.08} key={m.slug}>
                  <MasterclassCard m={m} locale={locale} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <p className="text-muted">{t.home.nextEmpty}</p>
          )}
        </div>
      </section>

      <section className="fashion-reach" aria-labelledby="reach-title">
        <div className="wrap fashion-reach-layout">
          <ScrollReveal>
            <p className="fashion-kicker">{t.brand}</p>
            <h2
              id="reach-title"
              className="mt-3 font-display text-3xl font-bold sm:text-4xl"
            >
              {t.home.countriesTitle}
            </h2>
          </ScrollReveal>
          <ul className="fashion-city-list">
            {countries.map((country, index) => (
              <li key={country.code}>
                <ScrollReveal delay={index * 0.06}>
                  <span>{country.city}</span>
                  <span>{country.name[locale]}</span>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="wrap flex flex-col items-start gap-5">
          <ScrollReveal>
            <p className="fashion-kicker">{t.home.videoEyebrow}</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold sm:text-4xl">
              {t.home.videosTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              {t.home.videosText}
            </p>
            <Link href={`/${locale}/videos`} className="btn btn-outline mt-6">
              {t.home.videosCta}
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="fashion-final-cta">
        <div className="wrap fashion-final-layout">
          <ScrollReveal>
            <p className="fashion-kicker fashion-kicker-light">
              {t.brand}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-6xl">
              {t.home.finalTitle}
            </h2>
          </ScrollReveal>
          <Link href={`/${locale}/academy`} className="btn btn-light">
            {t.home.finalCta}
          </Link>
        </div>
      </section>
    </>
  );
}
