import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import LangSwitch from "./LangSwitch";

const items = [
  ["academy", "academy"],
  ["masterclasses", "masterclasses"],
  ["catalogue", "catalogue"],
  ["videos", "videos"],
  // ["countries", "countries"],
  ["about", "about"],
  ["contact", "contact"],
] as const;

export default function Header({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex min-h-16 items-center justify-between gap-4">
        <Link
          href={`/${locale}`}
          className="flex items-center"
          aria-label={t.brand}
        >
          <Image
            src="/fabio-fashion.png"
            alt={t.brand}
            width={52}
            height={52}
            className="h-12 w-12 object-contain"
            priority
          />
        </Link>

        <nav
          aria-label="Navigation"
          className="hidden items-center gap-6 text-[15px] font-medium lg:flex"
        >
          {items.map(([key, path]) => (
            <Link
              key={key}
              href={`/${locale}/${path}`}
              className="py-2 text-ink hover:text-brand"
            >
              {t.nav[key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch locale={locale} />
          <details className="group relative lg:hidden">
            <summary
              aria-label={t.nav.menu}
              className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center rounded-full border border-line [&::-webkit-details-marker]:hidden"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <nav
              aria-label="Menu"
              className="absolute right-0 top-14 w-64 rounded-2xl border border-line bg-white p-2 shadow-lg"
            >
              {items.map(([key, path]) => (
                <Link
                  key={key}
                  href={`/${locale}/${path}`}
                  className="flex min-h-11 items-center rounded-xl px-4 font-medium text-ink hover:bg-veil"
                >
                  {t.nav[key]}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
