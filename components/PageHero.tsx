import Image from "next/image";

export default function PageHero({
  title,
  lead,
  visual,
  interactive = false,
}: {
  title: string;
  lead?: string;
  visual?: React.ReactNode;
  interactive?: boolean;
}) {
  return (
    <section
      className={`page-hero${interactive ? " page-hero-interactive" : ""}`}
    >
      <div className="wrap page-hero-inner">
        <div
          className="page-hero-copy"
          data-gsap-reveal={interactive ? undefined : ""}
        >
          <p className="page-hero-eyebrow">
            Fabio Fashion Empire · Style / Skills / Success
          </p>
          <h1>{title}</h1>
          {lead && <p className="page-hero-lead">{lead}</p>}
        </div>
        <div
          className={`page-hero-visual${interactive ? " page-hero-viewer" : ""}`}
          aria-hidden={visual ? undefined : true}
        >
          {visual ?? (
            <Image
              src="/img/coupe4_black_gold_dress.png"
              alt=""
              fill
              sizes="(max-width: 720px) 35vw, 36vw"
            />
          )}
          <span className="page-hero-index">Couture · 01</span>
        </div>
      </div>
    </section>
  );
}
