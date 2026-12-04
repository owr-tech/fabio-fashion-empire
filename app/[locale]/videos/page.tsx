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
      <section className="bg-white py-16">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-2xl border border-line p-7">
            <span className="w-fit rounded-full bg-veil px-3 py-1 text-[13px] font-semibold text-brand">
              {v.freeTitle}
            </span>
            <p className="text-lg leading-relaxed">{v.freeText}</p>
            <ul className="flex flex-col gap-2">
              {v.freeItems.map((i) => (
                <li key={i} className="rounded-xl bg-atelier p-4">
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4 rounded-2xl bg-night p-7 text-white">
            <span className="w-fit rounded-full bg-brand px-3 py-1 text-[13px] font-semibold text-white">
              {v.premiumTitle}
            </span>
            <p className="text-lg leading-relaxed text-veil">{v.premiumText}</p>
            <ul className="flex flex-col gap-2">
              {v.premiumItems.map((i) => (
                <li key={i} className="rounded-xl bg-white/10 p-4">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-veil py-14">
        <div className="wrap flex flex-col gap-3">
          <h2 className="font-display text-3xl font-bold">{v.soonTitle}</h2>
          <p className="max-w-2xl leading-relaxed text-muted">{v.soonText}</p>
        </div>
      </section>
    </>
  );
}
