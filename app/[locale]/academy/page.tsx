import Link from "next/link";
import { resolveLocale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import { makeMetadata } from "@/lib/meta";
import { longTrainingContent, longTrainingDurations } from "@/lib/data";
import PageHero from "@/components/PageHero";

export const generateMetadata = makeMetadata("academy");

export default async function AcademyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  return (
    <>
      <PageHero title={t.academy.title} lead={t.academy.lead} />

      <section className="bg-white py-16" data-gsap-reveal>
        <div className="wrap flex flex-col gap-8">
          <h2 className="max-w-3xl font-display text-3xl font-bold">
            {t.academy.longTitle}
          </h2>
          <div className="flex flex-col gap-3">
            <p className="text-muted">{t.academy.longText}</p>
            <ul className="flex flex-wrap gap-3">
              {longTrainingDurations.map((d) => (
                <li
                  key={d.fr}
                  className="rounded-full bg-brand px-5 py-2 font-semibold text-white"
                >
                  {d[locale]}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold">{t.academy.contentTitle}</h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {longTrainingContent.map((c) => (
                <li
                  key={c.fr}
                  className="rounded-2xl border border-line bg-atelier p-5 leading-relaxed"
                >
                  {c[locale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-veil py-16" data-gsap-reveal>
        <div className="wrap flex flex-col items-start gap-4">
          <h2 className="max-w-3xl font-display text-3xl font-bold">
            {t.academy.masterTitle}
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            {t.academy.masterText}
          </p>
          <Link href={`/${locale}/masterclasses`} className="btn btn-primary">
            {t.academy.masterCta}
          </Link>
        </div>
      </section>

      <section className="bg-white py-16" data-gsap-reveal>
        <div className="wrap grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-line p-7">
            <h2 className="font-display text-2xl font-bold">
              {t.academy.certTitle}
            </h2>
            <p className="mt-3 leading-relaxed text-muted">
              {t.academy.certText}
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 rounded-2xl bg-night p-7 text-white">
            <h2 className="font-display text-2xl font-bold">
              {t.academy.consultTitle}
            </h2>
            <p className="leading-relaxed text-veil">{t.academy.consultText}</p>
            <Link href={`/${locale}/contact`} className="btn btn-light mt-2">
              {t.ui.contactUs}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
