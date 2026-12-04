import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, isLocale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import {
  commonModules,
  contact,
  countries,
  editionModules,
  masterclasses,
} from "@/lib/data";
import { formatDateRange, formatMoney, getStatus } from "@/lib/format";
import { createPageMetadata } from "@/lib/meta";
import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/InquiryForm";

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    masterclasses.map((m) => ({ locale, slug: m.slug })),
  );
}

type Props = { params: Promise<{ locale: string; slug: string }> };

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const m = masterclasses.find((x) => x.slug === slug);
  if (!m) notFound();
  return { locale, m };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, m } = await load(params);
  return createPageMetadata(
    locale,
    m.title[locale],
    `${formatDateRange(m, locale)} · ${m.city}`,
    `/${locale}/masterclasses/${m.slug}`,
  );
}

export default async function MasterclassPage({ params }: Props) {
  const { locale, m } = await load(params);
  const t = getDict(locale);
  const status = getStatus(m);
  const country = countries.find((c) => c.code === m.country)!;

  const facts: [string, string][] = [
    [t.ui.dates, formatDateRange(m, locale)],
    [`${t.ui.venue}`, `${m.venue ? `${m.venue[locale]}, ` : ""}${m.city}, ${country.name[locale]}`],
  ];
  if (m.duration) facts.push([t.ui.duration, m.duration[locale]]);
  facts.push([t.ui.fullPrice, formatMoney(m.price, locale)]);
  if (m.fee) facts.push([t.ui.registrationFee, formatMoney(m.fee, locale)]);

  return (
    <>
      <PageHero title={m.title[locale]} lead={`${t.status[status]} · ${formatDateRange(m, locale)}`} />
      <section className="bg-white py-14">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_22rem]">
          <div className="flex flex-col gap-10">
            <Link
              href={`/${locale}/masterclasses`}
              className="font-semibold text-brand underline underline-offset-4"
            >
              ← {t.ui.back}
            </Link>

            <dl className="grid gap-4 sm:grid-cols-2">
              {facts.map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-atelier p-5" data-gsap-reveal>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-muted">
                    {k}
                  </dt>
                  <dd className="mt-1 text-lg font-medium">{v}</dd>
                </div>
              ))}
            </dl>

            {m.installments && (
              <p className="rounded-2xl border border-ok p-5 text-ok">
                {t.ui.installments}
              </p>
            )}

            <div className="flex flex-col gap-4">
              <h2 className="font-display text-2xl font-bold">
                {t.ui.commonModules}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {commonModules.map((x) => (
                  <li key={x.fr} className="rounded-xl border border-line p-4">
                    {x[locale]}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="font-display text-2xl font-bold">
                {t.ui.editionModules}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {editionModules.map((x) => (
                  <li key={x.fr} className="rounded-xl bg-veil p-4">
                    {x[locale]}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside id="reservation" className="h-fit">
            {status !== "past" ? (
              <div className="flex flex-col gap-5">
                <div className="rounded-2xl bg-night p-7 text-white">
                  <h2 className="font-display text-2xl font-bold">
                    {t.masterclasses.bookingTitle}
                  </h2>
                  <div className="mt-4 flex flex-col">
                    {m.oldPrice && (
                      <span className="text-sm text-veil line-through">
                        {formatMoney(m.oldPrice, locale)}
                      </span>
                    )}
                    <span className="text-3xl font-semibold">
                      {formatMoney(m.price, locale)}
                    </span>
                    {m.fee && (
                      <span className="mt-1 text-veil">
                        {t.masterclasses.registration} : {formatMoney(m.fee, locale)}
                      </span>
                    )}
                  </div>
                  <p className="mt-5 leading-relaxed text-veil">
                    {t.masterclasses.bookingText}
                  </p>
                </div>
                <InquiryForm
                  locale={locale}
                  recipient={contact.email}
                  kind="reservation"
                  masterclass={`${m.title[locale]} · ${formatDateRange(m, locale)}`}
                />
              </div>
            ) : (
              <div className="rounded-2xl bg-night p-7 text-white">
                <h2 className="font-display text-2xl font-bold">
                  {t.masterclasses.past}
                </h2>
                <Link
                  href={`/${locale}/contact`}
                  className="btn btn-light mt-6 w-full"
                >
                  {t.ui.contactUs}
                </Link>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
