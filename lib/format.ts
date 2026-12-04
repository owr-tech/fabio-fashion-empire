import type { Locale } from "./i18n";
import type { Masterclass, Money } from "./data";

const tag = (l: Locale) => (l === "fr" ? "fr-FR" : "en-GB");

export function formatDateRange(
  m: Pick<Masterclass, "start" | "end" | "monthOnly">,
  l: Locale,
): string {
  const s = new Date(`${m.start}T00:00:00Z`);
  const e = new Date(`${m.end}T00:00:00Z`);
  const month = (d: Date) =>
    new Intl.DateTimeFormat(tag(l), { month: "long", timeZone: "UTC" }).format(d);
  const year = e.getUTCFullYear();
  if (m.monthOnly) return `${month(s)} ${year}`;
  const d1 = s.getUTCDate();
  const d2 = e.getUTCDate();
  const sameMonth = s.getUTCMonth() === e.getUTCMonth();
  if (l === "fr") {
    return sameMonth
      ? `${d1} au ${d2} ${month(e)} ${year}`
      : `${d1} ${month(s)} au ${d2} ${month(e)} ${year}`;
  }
  return sameMonth
    ? `${d1}–${d2} ${month(e)} ${year}`
    : `${d1} ${month(s)} – ${d2} ${month(e)} ${year}`;
}

export type Status = "upcoming" | "ongoing" | "past";

export function getStatus(
  m: Pick<Masterclass, "start" | "end">,
  now: Date = new Date(),
): Status {
  const start = new Date(`${m.start}T00:00:00Z`).getTime();
  const endExclusive = new Date(`${m.end}T00:00:00Z`).getTime() + 86_400_000;
  const t = now.getTime();
  if (t < start) return "upcoming";
  if (t < endExclusive) return "ongoing";
  return "past";
}

export function formatMoney(money: Money, l: Locale): string {
  if (money.currency === "XOF") {
    return `${new Intl.NumberFormat(tag(l)).format(money.amount)} FCFA`;
  }
  return new Intl.NumberFormat(l === "fr" ? "fr-FR" : "en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(money.amount);
}
