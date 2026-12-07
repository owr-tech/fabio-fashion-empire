"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const frames = [
  {
    src: "/3D-corset/FABIO_CORSET_NOIR_FRONT_transparent.png",
    mirrored: false,
  },
  {
    src: "/3D-corset/FABIO_CORSET_NOIR_SIDE_transparent.webp",
    mirrored: false,
  },
  {
    src: "/3D-corset/FABIO_CORSET_NOIR_BACK_transparent.png",
    mirrored: false,
  },
  {
    src: "/3D-corset/FABIO_CORSET_NOIR_SIDE_transparent.webp",
    mirrored: true,
  },
  {
    src: "/3D-corset/FABIO_CORSET_NOIR_FRONT_transparent.png",
    mirrored: false,
  },
];

const descriptions = {
  fr: "Corset noir présenté de face, de profil et de dos.",
  en: "Black corset shown from the front, side, and back.",
} satisfies Record<Locale, string>;

export default function InteractiveCorsetViewer({
  locale,
}: {
  locale: Locale;
}) {
  const viewerRef = useRef<HTMLElement>(null);
  const frameRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const section = viewerRef.current?.closest(".page-hero-interactive");
    const imageFrames = frameRefs.current.filter(
      (frame): frame is HTMLDivElement => frame !== null,
    );
    if (!section || imageFrames.length !== frames.length) return;

    const context = gsap.context(() => {
      gsap.set(imageFrames, {
        autoAlpha: 0,
        scaleX: 0.025,
        transformOrigin: "center center",
      });
      gsap.set(imageFrames[0], { autoAlpha: 1, scaleX: 1 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      for (let index = 0; index < imageFrames.length - 1; index += 1) {
        timeline.to(
          imageFrames[index],
          { autoAlpha: 0, scaleX: 0.025, duration: 1, ease: "none" },
          index,
        );
        timeline.fromTo(
          imageFrames[index + 1],
          { autoAlpha: 0, scaleX: 0.025 },
          { autoAlpha: 1, scaleX: 1, duration: 1, ease: "none" },
          index,
        );
      }
    }, section);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <figure
      ref={viewerRef}
      className="corset-viewer"
      aria-label={descriptions[locale]}
    >
      {frames.map((frame, index) => (
        <div
          key={`${frame.src}-${index}`}
          ref={(element) => {
            frameRefs.current[index] = element;
          }}
          className="corset-viewer-frame"
        >
          <Image
            src={frame.src}
            alt=""
            fill
            preload={index === 0}
            sizes="(max-width: 720px) 90vw, 48vw"
            className={`corset-viewer-image${frame.mirrored ? " is-mirrored" : ""}`}
          />
        </div>
      ))}
    </figure>
  );
}
