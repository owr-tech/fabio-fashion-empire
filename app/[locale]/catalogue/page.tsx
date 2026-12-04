import Image from "next/image";
import { resolveLocale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import { makeMetadata } from "@/lib/meta";
import { cuts, type CutCategory } from "@/lib/data";
import PageHero from "@/components/PageHero";

export const generateMetadata = makeMetadata("catalogue");

const order: CutCategory[] = ["corsetry", "skirts", "tops", "dresses"];
const cutImages: Record<string, string> = {
  corset: "/img/coupe6_blue_corset%20(1).png",
  victoria: "/img/coupe7_green_corset.png",
  overbust: "/img/coupe5_gold_corset.png",
  funnel: "/img/coupe4_black_gold_dress.png",
  cup: "/img/coupe6_blue_corset%20(1).png",
  bustier: "/img/coupe5_gold_corset.png",
  "trained-skirt": "/img/coupe3_african_print.png",
  "flared-skirt": "/img/coupe1_gold_dress.png",
  "six-dart-skirt": "/img/coupe2_purple_dress.png",
  princess: "/img/coupe3_african_print.png",
  raglan: "/img/coupe6_blue_corset%20(1).png",
  bodice: "/img/coupe5_gold_corset.png",
  tunic: "/img/coupe7_green_corset.png",
  wedding: "/img/coupe1_gold_dress.png",
  evening: "/img/coupe2_purple_dress.png",
  ceremony: "/img/coupe4_black_gold_dress.png",
};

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
            <div key={cat} className="flex flex-col gap-6" data-gsap-reveal>
              <h2 className="font-display text-3xl font-bold">
                {t.catalogue.categories[cat]}
              </h2>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cuts
                  .filter((c) => c.category === cat)
                  .map((c) => (
                    <li
                      key={c.id}
                      className="catalogue-card overflow-hidden rounded-2xl"
                      data-gsap-reveal
                    >
                      <div className="catalogue-card-image">
                        <Image
                          src={cutImages[c.id]}
                          alt={c.name[locale]}
                          fill
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                        />
                      </div>
                      <div className="p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                          {t.catalogue.categories[c.category]}
                        </p>
                        <h3 className="mt-2 font-display text-xl font-medium">
                          {c.name[locale]}
                        </h3>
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
