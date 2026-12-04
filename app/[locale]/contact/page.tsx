import { resolveLocale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";
import { makeMetadata } from "@/lib/meta";
import { contact } from "@/lib/data";
import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/InquiryForm";

export const generateMetadata = makeMetadata("contact");

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const t = getDict(locale);
  const c = t.contact;
  const socials = (
    [
      ["Facebook", contact.facebook],
      ["Instagram", contact.instagram],
      ["TikTok", contact.tiktok],
    ] as const
  ).filter(([, url]) => url);
  const hasAny = contact.whatsapp || contact.email || socials.length > 0;

  return (
    <>
      <PageHero title={c.title} lead={c.lead} />
      <section className="bg-white py-16" data-gsap-reveal>
        <div className="wrap grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)]">
          <div className="flex flex-col gap-5" data-gsap-reveal>
            <div>
              <h2 className="font-display text-2xl font-bold">
                {t.forms.contactFormTitle}
              </h2>
            </div>
            <InquiryForm
              locale={locale}
              recipient={contact.email}
              kind="contact"
            />
          </div>
          <aside className="flex flex-col gap-5" data-gsap-reveal>
            <div className="flex flex-col gap-3 rounded-2xl bg-night p-7 text-white">
              <h2 className="font-display text-2xl font-bold">{c.consultTitle}</h2>
              <p className="leading-relaxed text-veil">{c.consultText}</p>
            </div>
            <div className="flex flex-col items-start gap-4 rounded-2xl border border-line p-7">
              {contact.whatsapp && (
                <a
                  className="btn btn-primary"
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.whatsapp}
                </a>
              )}
              {contact.email && (
                <a className="btn btn-outline" href={`mailto:${contact.email}`}>
                  {c.email}
                </a>
              )}
              {socials.length > 0 && (
                <div className="flex flex-col gap-2">
                  <div className="text-sm font-semibold uppercase tracking-wider text-muted">
                    {c.social}
                  </div>
                  <ul className="flex flex-wrap gap-3">
                    {socials.map(([name, url]) => (
                      <li key={name}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4"
                        >
                          {name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {!hasAny && <p className="text-muted">{c.soon}</p>}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
