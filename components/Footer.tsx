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
    <footer className="bg-brand text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <Link
            href={`/${locale}`}
            className="flex w-fit items-center"
            aria-label={t.brand}
          >
            <Image
              src="/fabio-fashion.png"
              alt={t.brand}
              width={64}
              height={64}
              className="h-16 w-16 object-contain"
            />
          </Link>
          <p className="max-w-xs text-[15px] leading-relaxed text-veil">
            {t.baseline}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <div className="text-sm font-semibold uppercase tracking-widest text-veil">
            {t.footer.explore}
          </div>
          <ul className="flex flex-col gap-1">
            {links.map(([key, path]) => (
              <li key={key}>
                <Link
                  href={`/${locale}/${path}`}
                  className="inline-flex min-h-11 items-center hover:underline"
                >
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <div className="text-sm font-semibold uppercase tracking-widest text-veil">
            {t.footer.where}
          </div>
          <ul className="flex flex-col gap-2 text-[15px]">
            {countries.map((c) => (
              <li key={c.code}>
                {c.city}, {c.name[locale]}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap py-5 text-sm text-veil">
          © {new Date().getFullYear()} {t.brand}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
