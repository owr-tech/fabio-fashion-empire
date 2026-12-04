"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import * as THREE from "three";

const looks = [
  { src: "/img/optimized/coupe1_gold_dress.webp", width: 3.25, height: 4.34, x: 0, y: -0.15 },
  { src: "/img/optimized/coupe5_gold_corset.webp", width: 1.48, height: 1.98, x: -1.92, y: -0.52 },
  { src: "/img/optimized/coupe2_purple_dress.webp", width: 1.5, height: 2, x: 1.95, y: -0.42 },
];

export default function ThreeHeroScene({
  onReady,
}: {
  onReady: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-3, 3, 3, -3, 0.1, 100);
    camera.position.z = 12;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch (error) {
      console.error("Three.js hero could not create a WebGL renderer.", error);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0xffffff, 0);
    host.appendChild(renderer.domElement);

    const group = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.1, 2.115, 96),
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.62,
        side: THREE.DoubleSide,
      }),
    );
    ring.position.z = -1;
    group.add(ring);

    const innerRing = new THREE.Mesh(
      new THREE.RingGeometry(2.27, 2.28, 96),
      new THREE.MeshBasicMaterial({
        color: "#d10a2a",
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide,
      }),
    );
    innerRing.position.z = -1.1;
    group.add(innerRing);
    scene.add(group);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const textures: THREE.Texture[] = [];
    const imageMeshes: THREE.Mesh[] = [];
    const sideMeshes: THREE.Mesh[] = [];
    let cancelled = false;
    const textureLoader = new THREE.TextureLoader();

    function render() {
      renderer.render(scene, camera);
    }

    function shouldShowSideLooks() {
      const element = hostRef.current;
      if (!element || window.innerWidth < 900) return false;
      const { width, height } = element.getBoundingClientRect();
      return width / Math.max(height, 1) > 0.8;
    }

    function resize() {
      const element = hostRef.current;
      if (!element) return;
      const { width, height } = element.getBoundingClientRect();
      if (!width || !height) return;
      const aspect = width / height;
      const frustumHeight = 6.25;
      camera.left = (-frustumHeight * aspect) / 2;
      camera.right = (frustumHeight * aspect) / 2;
      camera.top = frustumHeight / 2;
      camera.bottom = -frustumHeight / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      sideMeshes.forEach((mesh) => {
        mesh.visible = shouldShowSideLooks();
      });
      render();
    }

    const animationContext = gsap.context(() => {
      looks.forEach((look, index) => {
        textureLoader.load(
          look.src,
          (texture) => {
            if (cancelled) {
              texture.dispose();
              return;
            }
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.minFilter = THREE.LinearFilter;
            textures.push(texture);
            const material = new THREE.MeshBasicMaterial({
              map: texture,
              transparent: true,
              depthWrite: false,
              side: THREE.DoubleSide,
            });
            const mesh = new THREE.Mesh(
              new THREE.PlaneGeometry(look.width, look.height),
              material,
            );
            mesh.position.set(look.x, look.y, index === 0 ? 0.5 : -0.1);
            mesh.visible = index === 0 || shouldShowSideLooks();
            mesh.renderOrder = index === 0 ? 3 : 2;
            group.add(mesh);
            imageMeshes.push(mesh);
            if (index !== 0) sideMeshes.push(mesh);
            if (index === 0) {
              onReady();
              if (!reducedMotion) {
                renderer.setAnimationLoop(render);
                gsap.to(mesh.position, {
                  y: "+=0.07",
                  duration: 3.8,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                });
              }
            }
            render();
          },
          undefined,
          (error) => {
            console.error(`Unable to load fashion image: ${look.src}`, error);
          },
        );
      });

      if (!reducedMotion) {
        gsap.to(ring.rotation, {
          z: Math.PI * 2,
          duration: 55,
          ease: "none",
          repeat: -1,
        });
        gsap.to(innerRing.rotation, {
          z: -Math.PI * 2,
          duration: 75,
          ease: "none",
          repeat: -1,
        });
      }
    }, host);

    function handlePointerMove(event: PointerEvent) {
      if (reducedMotion || event.pointerType !== "mouse") return;
      const element = hostRef.current;
      if (!element) return;
      const bounds = element.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      gsap.to(group.rotation, {
        x: y * -0.025,
        y: x * 0.045,
        duration: 0.9,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    resize();
    window.addEventListener("resize", resize);
    host.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener("resize", resize);
      host.removeEventListener("pointermove", handlePointerMove);
      renderer.setAnimationLoop(null);
      animationContext.revert();
      gsap.killTweensOf(group.rotation);
      imageMeshes.forEach((mesh) => gsap.killTweensOf(mesh.position));
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      textures.forEach((texture) => texture.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onReady]);

  return <div ref={hostRef} className="three-hero-scene" />;
}
