import type { Metadata } from "next";
import { getDict, type Dict } from "./dict";
import { resolveLocale, type Locale } from "./i18n";

const metadataPaths: Record<keyof Dict["meta"], string> = {
  home: "",
  about: "about",
  academy: "academy",
  masterclasses: "masterclasses",
  catalogue: "catalogue",
  countries: "countries",
  videos: "videos",
  contact: "contact",
};

const shareImages: Record<Locale, string> = {
  fr: "/img/fabio-fashion-og-fr.jpg",
  en: "/img/fabio-fashion-og-en.jpg",
};

function getMetadataBase(): URL | undefined {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (siteUrl) return new URL(siteUrl);
  if (process.env.NODE_ENV === "development") return new URL("http://localhost:3000");
  return undefined;
}

export function createPageMetadata(
  locale: Locale,
  title: string,
  description: string,
  pathname: string,
): Metadata {
  const metadataBase = getMetadataBase();
  const canonical = metadataBase
    ? new URL(pathname, metadataBase).toString()
    : undefined;
  const image = metadataBase
    ? new URL(shareImages[locale], metadataBase).toString()
    : undefined;
  const imageAlt =
    locale === "fr"
      ? "Fabio Fashion Empire, académie de couture et masterclasses"
      : "Fabio Fashion Empire, couture academy and masterclasses";

  return {
    title,
    description,
    ...(metadataBase
      ? { metadataBase, alternates: { canonical } }
      : {}),
    openGraph: {
      title,
      description,
      siteName: getDict(locale).brand,
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      ...(canonical ? { url: canonical } : {}),
      ...(image
        ? { images: [{ url: image, width: 1200, height: 630, alt: imageAlt }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export function makeMetadata(key: keyof Dict["meta"]) {
  return async ({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> => {
    const locale = await resolveLocale(params);
    const m = getDict(locale).meta[key];
    const path = metadataPaths[key];
    return createPageMetadata(
      locale,
      m.title,
      m.description,
      `/${locale}${path ? `/${path}` : ""}`,
    );
  };
}
