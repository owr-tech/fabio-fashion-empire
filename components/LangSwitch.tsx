"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

export default function LangSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const rest = pathname.split("/").slice(2).join("/");
  const href = (l: Locale) => `/${l}${rest ? `/${rest}` : ""}`;

  return (
    <div
      className="flex overflow-hidden rounded-full border border-line bg-white"
      role="group"
      aria-label="Language / Langue"
    >
      {locales.map((l) => (
        <Link
          key={l}
          href={href(l)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          className={`flex min-h-11 min-w-11 items-center justify-center px-3 text-sm font-semibold ${
            l === locale ? "bg-brand text-white" : "text-ink hover:bg-veil"
          }`}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
