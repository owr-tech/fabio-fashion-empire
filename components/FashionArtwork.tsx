import Image from "next/image";

type ArtworkKind = "portrait" | "corset" | "pattern" | "dress";

const artworkSrc: Record<ArtworkKind, string> = {
  portrait: "/img/coupe1_gold_dress.png",
  corset: "/img/coupe6_blue_corset%20(1).png",
  pattern: "/img/coupe3_african_print.png",
  dress: "/img/coupe2_purple_dress.png",
};

export default function FashionArtwork({ kind }: { kind: ArtworkKind }) {
  return (
    <div className="fashion-artwork">
      <Image
        src={artworkSrc[kind]}
        alt=""
        fill
        sizes="(max-width: 720px) 90vw, 32vw"
      />
    </div>
  );
}
