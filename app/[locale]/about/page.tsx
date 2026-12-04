import { resolveLocale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import { makeMetadata } from "@/lib/meta";
import PageHero from "@/components/PageHero";

export const generateMetadata = makeMetadata("about");

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  return (
    <>
      <PageHero title={t.about.title} lead={t.about.lead} />
      <section className="bg-white py-16" data-gsap-reveal>
        <div className="wrap grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-3xl font-bold">
              {t.about.positionTitle}
            </h2>
            <ul className="flex flex-col gap-3">
              {t.about.position.map((p) => (
                <li key={p} className="rounded-2xl bg-atelier p-5 leading-relaxed">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-3xl font-bold">
              {t.about.offerTitle}
            </h2>
            <ul className="flex flex-col gap-3">
              {t.about.offer.map((p) => (
                <li key={p} className="rounded-2xl bg-veil p-5 leading-relaxed">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-brand py-14 text-center text-white" data-gsap-reveal>
        <p className="wrap font-display text-3xl font-bold sm:text-4xl">
          {t.baseline}
        </p>
        <p className="wrap mt-2 text-veil">{t.about.quote}</p>
      </section>
    </>
  );
}
