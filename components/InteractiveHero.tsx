"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useState } from "react";

const ThreeHeroScene = dynamic(() => import("./ThreeHeroScene"), {
  ssr: false,
});

export default function InteractiveHero({ alt }: { alt: string }) {
  const [sceneReady, setSceneReady] = useState(false);
  const handleSceneReady = useCallback(() => setSceneReady(true), []);

  return (
    <div className="editorial-hero-media">
      <Image
        src="/img/optimized/coupe1_gold_dress.webp"
        alt={alt}
        fill
        priority
        sizes="(max-width: 720px) 90vw, 48vw"
        className={`editorial-static-image${sceneReady ? " is-ready" : ""}`}
      />
      <div className="editorial-webgl" aria-hidden="true">
        <ThreeHeroScene onReady={handleSceneReady} />
      </div>
    </div>
  );
}
