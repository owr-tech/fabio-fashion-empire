"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

gsap.registerPlugin(ScrollTrigger);

type ViewerStatus = "proxy" | "model" | "unavailable" | "model-error";

const MODEL_URL = "/models/corset.glb";
const USE_TEMPORARY_PROXY = true;

function radiusAt(height: number, profile: Array<[number, number]>) {
  for (let index = 1; index < profile.length; index += 1) {
    const [previousRadius, previousHeight] = profile[index - 1];
    const [radius, currentHeight] = profile[index];
    if (height <= currentHeight) {
      const progress =
        (height - previousHeight) / (currentHeight - previousHeight);
      return THREE.MathUtils.lerp(previousRadius, radius, progress);
    }
  }
  return profile[profile.length - 1][0];
}

function makeTube(
  points: THREE.Vector3[],
  radius: number,
  material: THREE.Material,
  closed = false,
) {
  const curve = new THREE.CatmullRomCurve3(points, closed);
  return new THREE.Mesh(
    new THREE.TubeGeometry(
      curve,
      Math.max(24, points.length * 2),
      radius,
      6,
      closed,
    ),
    material,
  );
}

function createTemporaryCorsetProxy() {
  const group = new THREE.Group();
  const profile: Array<[number, number]> = [
    [0.47, -1.2],
    [0.61, -1.08],
    [0.53, -0.82],
    [0.42, -0.34],
    [0.39, 0.1],
    [0.48, 0.57],
    [0.63, 0.86],
    [0.61, 0.98],
  ];
  const fabric = new THREE.MeshStandardMaterial({
    color: "#171519",
    roughness: 0.42,
    metalness: 0.04,
  });
  const seam = new THREE.MeshStandardMaterial({
    color: "#39343a",
    roughness: 0.58,
  });
  const lace = new THREE.MeshStandardMaterial({
    color: "#08080a",
    roughness: 0.7,
  });
  const eyelet = new THREE.MeshStandardMaterial({
    color: "#b79b65",
    roughness: 0.32,
    metalness: 0.72,
  });

  group.add(
    new THREE.Mesh(
      new THREE.LatheGeometry(
        profile.map(([radius, height]) => new THREE.Vector2(radius, height)),
        64,
      ),
      fabric,
    ),
  );

  const cupGeometry = new THREE.SphereGeometry(1, 28, 20);
  for (const side of [-1, 1]) {
    const cup = new THREE.Mesh(cupGeometry, fabric);
    cup.scale.set(0.31, 0.22, 0.23);
    cup.position.set(side * 0.28, 0.91, 0.13);
    group.add(cup);
  }

  for (const angle of [-0.74, -0.49, -0.25, 0, 0.25, 0.49, 0.74]) {
    const points: THREE.Vector3[] = [];
    for (let step = 0; step <= 16; step += 1) {
      const height = THREE.MathUtils.lerp(-1.06, 0.83, step / 16);
      const radius = radiusAt(height, profile) + 0.012;
      points.push(
        new THREE.Vector3(
          Math.sin(angle) * radius,
          height,
          Math.cos(angle) * radius,
        ),
      );
    }
    group.add(makeTube(points, 0.012, seam));
  }

  for (const height of [-1.1, 0.92]) {
    const radius = radiusAt(height, profile) + 0.008;
    const points = Array.from({ length: 64 }, (_, index) => {
      const angle = (index / 64) * Math.PI * 2;
      return new THREE.Vector3(
        Math.sin(angle) * radius,
        height,
        Math.cos(angle) * radius,
      );
    });
    group.add(makeTube(points, 0.012, seam, true));
  }

  for (let index = 0; index < 6; index += 1) {
    const height = THREE.MathUtils.lerp(-0.88, 0.64, index / 5);
    const backRadius = radiusAt(height, profile) + 0.03;
    for (const side of [-1, 1]) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.032, 0.009, 6, 12),
        eyelet,
      );
      ring.position.set(side * 0.085, height, -backRadius);
      ring.rotation.y = Math.PI;
      group.add(ring);
    }

    if (index > 0) {
      const previousHeight = THREE.MathUtils.lerp(-0.88, 0.64, (index - 1) / 5);
      const previousRadius = radiusAt(previousHeight, profile) + 0.03;
      const left = new THREE.Vector3(-0.085, previousHeight, -previousRadius);
      const right = new THREE.Vector3(0.085, height, -backRadius);
      const otherLeft = new THREE.Vector3(-0.085, height, -backRadius);
      const otherRight = new THREE.Vector3(0.085, previousHeight, -previousRadius);
      group.add(makeTube([left, right], 0.014, lace));
      group.add(makeTube([otherLeft, otherRight], 0.014, lace));
    }
  }

  return group;
}

function disposeObject(object: THREE.Object3D) {
  const textures = new Set<THREE.Texture>();
  object.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    child.geometry.dispose();
    const materials = Array.isArray(child.material)
      ? child.material
      : [child.material];
    materials.forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value instanceof THREE.Texture) textures.add(value);
      });
      material.dispose();
    });
  });
  textures.forEach((texture) => texture.dispose());
}

function fitModelToProxyScale(model: THREE.Object3D) {
  model.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(model);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  if (!Number.isFinite(size.y) || size.y <= 0) {
    throw new Error("The corset GLB has no measurable height.");
  }
  model.scale.multiplyScalar(2.2 / size.y);
  model.position.sub(center.multiplyScalar(2.2 / size.y));
}

export default function CorsetScene({
  onStatusChange,
}: {
  onStatusChange: (status: ViewerStatus) => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const hostElement = host;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0, 0.05, 5.8);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: window.innerWidth >= 720,
        powerPreference: "low-power",
      });
    } catch (error) {
      console.error("Corset viewer could not create a WebGL renderer.", error);
      onStatusChange("unavailable");
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight("#c9c1b6", 1.25));
    const keyLight = new THREE.DirectionalLight("#fff1d8", 3.2);
    keyLight.position.set(-3, 4, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight("#b5c5df", 1.7);
    fillLight.position.set(3, 0, -4);
    scene.add(fillLight);
    const rimLight = new THREE.PointLight("#d3a76a", 16, 8);
    rimLight.position.set(0, 2.5, 1.8);
    scene.add(rimLight);

    const modelRoot = new THREE.Group();
    const proxy = createTemporaryCorsetProxy();
    modelRoot.add(proxy);
    scene.add(modelRoot);
    onStatusChange("proxy");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let cancelled = false;

    function render() {
      renderer.render(scene, camera);
    }

    function updateSize() {
      const { width, height } = hostElement.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.fov = camera.aspect < 0.8 ? 43 : 36;
      camera.position.z = camera.aspect < 0.8 ? 6.45 : 5.8;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      render();
    }

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(hostElement);
    updateSize();

    const visibilityObserver =
      typeof IntersectionObserver === "undefined"
        ? undefined
        : new IntersectionObserver(([entry]) => {
            renderer.setAnimationLoop(entry.isIntersecting ? render : null);
          });
    if (visibilityObserver) {
      visibilityObserver.observe(hostElement);
    } else {
      renderer.setAnimationLoop(render);
    }

    const section = host.closest(".page-hero-interactive") ?? host;
    const animationContext = gsap.context(() => {
      if (reducedMotion) return;
      const closeCameraZ = camera.position.z * 0.84;
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      timeline.to(modelRoot.rotation, {
        y: Math.PI * 2,
        duration: 1,
        ease: "none",
      });
      timeline.to(
        camera.position,
        { z: closeCameraZ, duration: 0.42, ease: "none" },
        0.14,
      );
      timeline.to(
        camera.position,
        { z: camera.position.z, duration: 0.44, ease: "none" },
        0.56,
      );
      timeline.to(
        modelRoot.scale,
        { x: 1.08, y: 1.08, z: 1.08, duration: 0.42, ease: "none" },
        0.14,
      );
      timeline.to(
        modelRoot.scale,
        { x: 1, y: 1, z: 1, duration: 0.44, ease: "none" },
        0.56,
      );
    }, section);

    if (!USE_TEMPORARY_PROXY) {
      const loader = new GLTFLoader();
      loader.load(
        MODEL_URL,
        (gltf) => {
          if (cancelled) {
            disposeObject(gltf.scene);
            return;
          }
          try {
            fitModelToProxyScale(gltf.scene);
            proxy.visible = false;
            modelRoot.add(gltf.scene);
            onStatusChange("model");
            render();
          } catch (error) {
            console.error("Unable to prepare the corset GLB.", error);
            disposeObject(gltf.scene);
            onStatusChange("model-error");
          }
        },
        undefined,
        (error) => {
          if (cancelled) return;
          console.error(
            `Unable to load the corset model at ${MODEL_URL}.`,
            error,
          );
          onStatusChange("model-error");
        },
      );
    }

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      visibilityObserver?.disconnect();
      renderer.setAnimationLoop(null);
      animationContext.revert();
      disposeObject(scene);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onStatusChange]);

  return <div ref={hostRef} className="corset-scene" />;
}
