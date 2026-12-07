import { resolveLocale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import { makeMetadata } from "@/lib/meta";
import { masterclasses } from "@/lib/data";
import { getStatus } from "@/lib/format";
import PageHero from "@/components/PageHero";
import MasterclassCard from "@/components/MasterclassCard";
import InteractiveCorsetViewer from "@/components/InteractiveCorsetViewer";

export const generateMetadata = makeMetadata("masterclasses");
export const revalidate = 3600;

export default async function MasterclassesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const upcoming = masterclasses
    .filter((m) => getStatus(m) !== "past")
    .sort((a, b) => a.start.localeCompare(b.start));
  const past = masterclasses
    .filter((m) => getStatus(m) === "past")
    .sort((a, b) => b.start.localeCompare(a.start));

  return (
    <>
      <PageHero
        title={t.masterclasses.title}
        lead={t.masterclasses.lead}
        interactive
        visual={<InteractiveCorsetViewer locale={locale} />}
      />
      <section className="bg-white py-16">
        <div className="wrap flex flex-col gap-14">
          {upcoming.length > 0 && (
            <div className="flex flex-col gap-6">
              <h2 className="font-display text-3xl font-bold">
                {t.masterclasses.upcoming}
              </h2>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {upcoming.map((m) => (
                  <MasterclassCard key={m.slug} m={m} locale={locale} />
                ))}
              </div>
            </div>
          )}
          {past.length > 0 && (
            <div className="flex flex-col gap-6">
              <h2 className="font-display text-3xl font-bold">
                {t.masterclasses.past}
              </h2>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {past.map((m) => (
                  <MasterclassCard key={m.slug} m={m} locale={locale} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
