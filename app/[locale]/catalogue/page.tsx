import { resolveLocale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import { makeMetadata } from "@/lib/meta";
import { cuts, type CutCategory } from "@/lib/data";
import PageHero from "@/components/PageHero";

export const generateMetadata = makeMetadata("catalogue");

const order: CutCategory[] = ["corsetry", "skirts", "tops", "dresses"];

export default async function CataloguePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  return (
    <>
      <PageHero title={t.catalogue.title} lead={t.catalogue.lead} />
      <section className="bg-white py-16">
        <div className="wrap flex flex-col gap-14">
          {order.map((cat) => (
            <div key={cat} className="flex flex-col gap-6">
              <h2 className="font-display text-3xl font-bold">
                {t.catalogue.categories[cat]}
              </h2>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cuts
                  .filter((c) => c.category === cat)
                  .map((c) => (
                    <li
                      key={c.id}
                      className="overflow-hidden rounded-2xl border border-line bg-white"
                    >
                      <div className="flex h-48 items-center justify-center bg-veil text-sm font-semibold text-brand-deep">
                        {t.catalogue.photo}
                      </div>
                      <div className="p-5 font-display text-xl font-bold">
                        {c.name[locale]}
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-night text-white">
        <div className="wrap flex flex-col gap-3 py-14">
          <h2 className="font-display text-3xl font-bold">
            {t.catalogue.marketplaceTitle}
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-veil">
            {t.catalogue.marketplaceText}
          </p>
        </div>
      </section>
    </>
  );
}
