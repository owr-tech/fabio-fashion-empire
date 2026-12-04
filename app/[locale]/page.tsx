import Image from "next/image";
import Link from "next/link";
import { resolveLocale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import { makeMetadata } from "@/lib/meta";
import {
  commonModules,
  countries,
  cuts,
  longTrainingDurations,
  masterclasses,
} from "@/lib/data";
import { getStatus } from "@/lib/format";
import MasterclassCard from "@/components/MasterclassCard";
import FashionArtwork from "@/components/FashionArtwork";
import InteractiveHero from "@/components/InteractiveHero";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollReveal from "@/components/ScrollReveal";

export const generateMetadata = makeMetadata("home");
export const revalidate = 3600;

const featuredCuts = [
  { id: "corset", artwork: "corset" },
  { id: "princess", artwork: "pattern" },
  { id: "wedding", artwork: "dress" },
] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const next = masterclasses
    .filter((masterclass) => getStatus(masterclass) !== "past")
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, 3);

  const looks = featuredCuts.flatMap((item) => {
    const cut = cuts.find((candidate) => candidate.id === item.id);
    return cut ? [{ ...item, cut }] : [];
  });

  return (
    <>
      <ScrollProgress />

      <section className="editorial-hero" aria-labelledby="home-title">
        <div className="wrap editorial-hero-layout">
          <div className="editorial-copy">
            <p className="editorial-eyebrow" data-gsap-reveal>
              {t.home.eyebrow}
            </p>
            <h1 id="home-title" data-gsap-reveal data-gsap-delay="0.08">
              {t.home.heroTitle}
            </h1>
            <p
              className="editorial-baseline"
              data-gsap-reveal
              data-gsap-delay="0.14"
            >
              {t.baseline}
            </p>
            <p
              className="editorial-description"
              data-gsap-reveal
              data-gsap-delay="0.2"
            >
              {t.home.heroText}
            </p>
            <div className="editorial-hero-actions" data-gsap-reveal>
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
            <a className="editorial-scroll" href="#atelier">
              {t.home.scrollLabel}
            </a>
          </div>

          <ScrollReveal className="editorial-stage" delay={0.1}>
            <InteractiveHero alt={t.home.heroImageAlt} />
            <div className="editorial-stage-label">
              <span>{t.home.heroArtLabel}</span>
              <span>{t.home.heroArtCaption}</span>
            </div>
          </ScrollReveal>
          <span className="editorial-hero-note" aria-hidden="true">
            FABIO FASHION EMPIRE · COUTURE
          </span>
        </div>
      </section>

      <div className="editorial-marquee" aria-label="Style, skills, success">
        <div className="editorial-marquee-inner">
          <span>Style</span>
          <span aria-hidden="true">✦</span>
          <span>Skills</span>
          <span aria-hidden="true">✦</span>
          <span>Success</span>
        </div>
      </div>

      <section
        id="atelier"
        className="editorial-section"
        aria-labelledby="craft-title"
      >
        <div className="wrap editorial-section-inner">
          <ScrollReveal className="editorial-photo">
            <Image
              src="/img/coupe3_african_print.png"
              alt={t.home.craftTitle}
              fill
              sizes="(max-width: 720px) 90vw, 42vw"
            />
            <span className="editorial-photo-caption">
              {t.home.modulesLabel}
            </span>
          </ScrollReveal>

          <div className="editorial-section-copy">
            <ScrollReveal>
              <p className="editorial-eyebrow">{t.home.craftEyebrow}</p>
              <h2 id="craft-title">{t.home.craftTitle}</h2>
              <p>{t.home.craftText}</p>
            </ScrollReveal>

            <ol className="editorial-steps">
              {t.home.craftSteps.map((step, index) => (
                <li key={step.title} data-gsap-reveal data-gsap-delay={index * 0.06}>
                  <span className="editorial-step-number">
                    0{index + 1}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-2 pt-4">
              {commonModules.slice(0, 5).map((module) => (
                <span
                  className="fashion-technique-chip"
                  key={module[locale]}
                >
                  {module[locale]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-lookbook" aria-labelledby="lookbook-title">
        <div className="wrap">
          <ScrollReveal className="editorial-lookbook-heading">
            <div>
              <p className="editorial-eyebrow">{t.home.lookbookEyebrow}</p>
              <h2 id="lookbook-title">{t.home.lookbookTitle}</h2>
            </div>
            <p className="editorial-lookbook-intro">{t.home.lookbookText}</p>
          </ScrollReveal>

          <div className="editorial-lookbook-grid">
            {looks.map((item, index) => (
              <ScrollReveal
                className="editorial-lookbook-card"
                delay={index * 0.08}
                key={item.cut.id}
              >
                <div className="editorial-lookbook-image">
                  <FashionArtwork kind={item.artwork} />
                </div>
                <div className="editorial-lookbook-card-copy">
                  <div>
                    <p>{t.catalogue.categories[item.cut.category]}</p>
                    <h3>{item.cut.name[locale]}</h3>
                  </div>
                  <span aria-hidden="true" className="editorial-lookbook-index">
                    0{index + 1}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/55">
            {t.home.lookbookNote}
          </p>
          <Link
            href={`/${locale}/catalogue`}
            className="editorial-text-link mt-5"
          >
            {t.home.lookbookCta}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="editorial-programs" aria-labelledby="program-title">
        <div className="wrap">
          <ScrollReveal className="editorial-programs-heading">
            <div>
              <p className="editorial-eyebrow">{t.home.programEyebrow}</p>
              <h2 id="program-title">{t.home.waysTitle}</h2>
            </div>
            <p className="editorial-lookbook-intro text-muted">
              {t.home.programText}
            </p>
          </ScrollReveal>

          <div className="editorial-program-grid">
            <ScrollReveal className="editorial-program-card">
              <span className="editorial-program-index">A</span>
              <h3>{t.home.longTitle}</h3>
              <p>{t.home.longText}</p>
              <ul className="flex flex-wrap gap-2">
                {longTrainingDurations.map((duration) => (
                  <li className="fashion-technique-chip" key={duration.fr}>
                    {duration[locale]}
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/academy`}
                className="btn btn-outline mt-auto"
              >
                {t.home.learnMore}
              </Link>
            </ScrollReveal>

            <ScrollReveal
              className="editorial-program-card editorial-program-card-accent"
              delay={0.1}
            >
              <span className="editorial-program-index">B</span>
              <h3>{t.home.masterTitle}</h3>
              <p>{t.home.masterText}</p>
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
        className="editorial-upcoming"
        aria-labelledby="masterclasses-title"
      >
        <div className="wrap">
          <ScrollReveal className="editorial-upcoming-heading">
            <div>
              <p className="editorial-eyebrow">{t.home.nextEyebrow}</p>
              <h2 id="masterclasses-title">{t.home.nextTitle}</h2>
            </div>
            <Link
              href={`/${locale}/masterclasses`}
              className="editorial-text-link text-ink"
            >
              {t.ui.seeAll}
              <span aria-hidden="true">↗</span>
            </Link>
          </ScrollReveal>
          {next.length ? (
            <div className="editorial-upcoming-grid">
              {next.map((masterclass) => (
                <MasterclassCard
                  key={masterclass.slug}
                  m={masterclass}
                  locale={locale}
                />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-muted">{t.home.nextEmpty}</p>
          )}
        </div>
      </section>

      <section className="editorial-reach" aria-labelledby="reach-title">
        <div className="wrap editorial-reach-layout">
          <ScrollReveal>
            <p className="editorial-eyebrow">{t.brand}</p>
            <h2
              id="reach-title"
              className="mt-3 font-display text-4xl font-medium sm:text-5xl"
            >
              {t.home.countriesTitle}
            </h2>
          </ScrollReveal>
          <ul className="editorial-country-list">
            {countries.map((country, index) => (
              <li
                key={country.code}
                data-gsap-reveal
                data-gsap-delay={index * 0.06}
              >
                <span>{country.city}</span>
                <span>{country.name[locale]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="editorial-video" aria-labelledby="videos-title">
        <div className="wrap editorial-video-layout">
          <ScrollReveal>
            <p className="editorial-eyebrow">{t.home.videoEyebrow}</p>
            <h2 id="videos-title">{t.home.videosTitle}</h2>
            <p>{t.home.videosText}</p>
          </ScrollReveal>
          <Link href={`/${locale}/videos`} className="btn btn-outline">
            {t.home.videosCta}
          </Link>
        </div>
      </section>

      <section className="editorial-final">
        <div className="wrap editorial-final-layout">
          <ScrollReveal>
            <p className="editorial-eyebrow">{t.brand}</p>
            <h2>{t.home.finalTitle}</h2>
          </ScrollReveal>
          <Link href={`/${locale}/academy`} className="btn btn-light">
            {t.home.finalCta}
          </Link>
        </div>
      </section>
    </>
  );
}
