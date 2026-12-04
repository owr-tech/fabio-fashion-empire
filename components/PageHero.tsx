import Image from "next/image";

export default function PageHero({
  title,
  lead,
}: {
  title: string;
  lead?: string;
}) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero-inner">
        <div className="page-hero-copy" data-gsap-reveal>
          <p className="page-hero-eyebrow">
            Fabio Fashion Empire · Style / Skills / Success
          </p>
          <h1>{title}</h1>
          {lead && <p className="page-hero-lead">{lead}</p>}
        </div>
        <div className="page-hero-visual" aria-hidden="true">
          <Image
            src="/img/coupe4_black_gold_dress.png"
            alt=""
            fill
            sizes="(max-width: 720px) 35vw, 36vw"
          />
          <span className="page-hero-index">Couture · 01</span>
        </div>
      </div>
    </section>
  );
}
