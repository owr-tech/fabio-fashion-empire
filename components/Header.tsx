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
  ["about", "about"],
  ["contact", "contact"],
] as const;

export default function Header({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <Link href={`/${locale}`} className="site-brand" aria-label={t.brand}>
          <Image
            src="/fabio-fashion.png"
            alt=""
            width={52}
            height={52}
            className="object-contain"
            priority
          />
          <span className="site-brand-copy">
            {t.brand}
            <small>Academy &amp; Empire</small>
          </span>
        </Link>

        <nav aria-label="Navigation" className="site-nav">
          {items.map(([key, path]) => (
            <Link key={key} href={`/${locale}/${path}`}>
              {t.nav[key]}
            </Link>
          ))}
        </nav>

        <div className="site-header-actions">
          <LangSwitch locale={locale} />
          <Link
            href={`/${locale}/academy`}
            className="btn btn-primary header-cta"
          >
            {t.home.heroCta}
          </Link>
          <details className="mobile-menu">
            <summary aria-label={t.nav.menu}>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <nav aria-label="Menu" className="mobile-nav">
              {items.map(([key, path]) => (
                <Link key={key} href={`/${locale}/${path}`}>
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
