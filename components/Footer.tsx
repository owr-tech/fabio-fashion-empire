import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import { countries } from "@/lib/data";

const links = [
  ["masterclasses", "masterclasses"],
  ["academy", "academy"],
  ["catalogue", "catalogue"],
  ["videos", "videos"],
  ["contact", "contact"],
] as const;

export default function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-main">
        <div className="flex flex-col gap-3">
          <Link
            href={`/${locale}`}
            className="site-brand"
            aria-label={t.brand}
          >
            <Image
              src="/fabio-fashion.png"
              alt={t.brand}
              width={64}
              height={64}
              className="object-contain"
            />
            <span className="site-brand-copy">
              {t.brand}
              <small>Academy &amp; Empire</small>
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-white/65">
            {t.baseline}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <div className="site-footer-label">
            {t.footer.explore}
          </div>
          <ul className="site-footer-links">
            {links.map(([key, path]) => (
              <li key={key}>
                <Link
                  href={`/${locale}/${path}`}
                >
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <div className="site-footer-label">
            {t.footer.where}
          </div>
          <ul className="site-footer-links">
            {countries.map((c) => (
              <li key={c.code}>
                {c.city}, {c.name[locale]}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="site-footer-bottom">
        <div className="wrap">
          © {new Date().getFullYear()} {t.brand}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
