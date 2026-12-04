import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import { countries, type Masterclass } from "@/lib/data";
import { formatDateRange, formatMoney, getStatus } from "@/lib/format";

const badge = {
  upcoming: "bg-white text-ok border border-ok",
  ongoing: "bg-white text-warn border border-warn",
  past: "bg-atelier text-muted border border-line",
} as const;

export default function MasterclassCard({
  m,
  locale,
}: {
  m: Masterclass;
  locale: Locale;
}) {
  const t = getDict(locale);
  const status = getStatus(m);
  const country = countries.find((c) => c.code === m.country)!;

  return (
    <article
      className="masterclass-card flex flex-col gap-4 rounded-2xl"
      data-gsap-reveal
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-[13px] font-semibold ${badge[status]}`}
        >
          {t.status[status]}
        </span>
        <span className="rounded-full bg-veil px-3 py-1 text-[13px] font-semibold text-brand">
          {m.city}, {country.name[locale]}
        </span>
      </div>
      <h3 className="font-display text-2xl font-bold leading-tight">
        {m.title[locale]}
      </h3>
      <p className="text-[15px] leading-relaxed text-muted">
        {formatDateRange(m, locale)}
        {m.venue ? ` · ${m.venue[locale]}` : ""}
      </p>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col">
          {m.oldPrice && (
            <span className="text-sm text-muted line-through">
              {formatMoney(m.oldPrice, locale)}
            </span>
          )}
          <span className="text-2xl font-semibold text-brand">
            {formatMoney(m.price, locale)}
          </span>
        </div>
        <Link
          href={`/${locale}/masterclasses/${m.slug}`}
          className="btn btn-outline"
        >
          {t.ui.details}
        </Link>
      </div>
    </article>
  );
}
