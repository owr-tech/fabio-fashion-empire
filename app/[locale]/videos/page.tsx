import { resolveLocale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import { makeMetadata } from "@/lib/meta";
import PageHero from "@/components/PageHero";

export const generateMetadata = makeMetadata("videos");

export default async function VideosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const v = t.videos;
  return (
    <>
      <PageHero title={v.title} lead={v.lead} />
      <section className="video-access-section" data-gsap-reveal>
        <div className="wrap video-access-grid">
          <article
            className="video-access-card video-access-card-free"
            data-gsap-reveal
          >
            <header className="video-access-card-header">
              <span className="video-access-card-step">01</span>
              <span className="video-access-card-label">{v.freeTitle}</span>
            </header>
            <div className="video-access-card-body">
              <span className="video-access-watermark" aria-hidden="true">
                01
              </span>
              <p className="video-access-description">{v.freeText}</p>
              <ul className="video-access-list">
                {v.freeItems.map((item, index) => (
                  <li key={item}>
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
          <article
            className="video-access-card video-access-card-premium"
            data-gsap-reveal
          >
            <header className="video-access-card-header">
              <span className="video-access-card-step">02</span>
              <span className="video-access-card-label">{v.premiumTitle}</span>
            </header>
            <div className="video-access-card-body">
              <span className="video-access-watermark" aria-hidden="true">
                02
              </span>
              <p className="video-access-description">{v.premiumText}</p>
              <ul className="video-access-list">
                {v.premiumItems.map((item, index) => (
                  <li key={item}>
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>
      <section className="bg-veil py-14" data-gsap-reveal>
        <div className="wrap flex flex-col gap-3">
          <h2 className="font-display text-3xl font-bold">{v.soonTitle}</h2>
          <p className="max-w-2xl leading-relaxed text-muted">{v.soonText}</p>
        </div>
      </section>
    </>
  );
}
