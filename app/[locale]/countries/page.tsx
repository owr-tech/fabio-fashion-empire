import Link from "next/link";
import { resolveLocale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import { makeMetadata } from "@/lib/meta";
import { countries, masterclasses } from "@/lib/data";
import { formatDateRange } from "@/lib/format";
import PageHero from "@/components/PageHero";

export const generateMetadata = makeMetadata("countries");

export default async function CountriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  return (
    <>
      <PageHero title={t.countries.title} lead={t.countries.lead} />
      <section className="bg-white py-16">
        <div className="wrap grid gap-6 md:grid-cols-2">
          {countries.map((c) => {
            const list = masterclasses
              .filter((m) => m.country === c.code)
              .sort((a, b) => a.start.localeCompare(b.start));
            return (
              <div
                key={c.code}
                className="flex flex-col gap-4 rounded-2xl border border-line p-7"
                data-gsap-reveal
              >
                <div>
                  <h2 className="font-display text-3xl font-bold">{c.city}</h2>
                  <p className="text-muted">{c.name[locale]}</p>
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                  {t.countries.editions}
                </h3>
                {list.length ? (
                  <ul className="flex flex-col gap-2">
                    {list.map((m) => (
                      <li key={m.slug}>
                        <Link
                          href={`/${locale}/masterclasses/${m.slug}`}
                          className="flex min-h-11 flex-col justify-center rounded-xl bg-atelier px-4 py-2 hover:bg-veil"
                        >
                          <span className="font-medium">{m.title[locale]}</span>
                          <span className="text-sm text-muted">
                            {formatDateRange(m, locale)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted">{t.countries.noEdition}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
