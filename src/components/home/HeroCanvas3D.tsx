"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const BLADE_COORDS: Array<Array<[number, number]>> = [
  [
    [36.27, 2.36],
    [70.82, 21.67],
    [71.46, 33.26],
    [42.92, 17.38],
    [36.27, 13.95],
    [5.79, 31.55],
    [15.67, 14.59],
  ],
  [
    [43.56, 2.36],
    [63.3, 2.36],
    [84.33, 14.38],
    [84.33, 54.29],
    [74.46, 59.87],
    [74.46, 20.39],
  ],
  [
    [36.7, 17.6],
    [46.78, 23.18],
    [12.45, 43.56],
    [12.88, 76.39],
    [12.66, 78.97],
    [2.79, 62.02],
    [2.36, 37.77],
  ],
  [
    [87.34, 21.03],
    [97.42, 37.98],
    [97.64, 62.45],
    [63.95, 81.97],
    [61.37, 81.55],
    [53.22, 76.61],
    [87.77, 56.22],
  ],
  [
    [25.75, 39.48],
    [26.18, 78.97],
    [57.08, 96.78],
    [47.42, 97.0],
    [37.12, 97.0],
    [16.31, 84.98],
    [16.09, 45.49],
  ],
  [
    [29.4, 66.09],
    [63.52, 85.62],
    [94.64, 67.81],
    [89.48, 77.25],
    [84.55, 85.41],
    [63.52, 97.21],
    [29.83, 77.9],
  ],
];

export function HeroCanvas3D({
  scrollProgress = 0,
  onReady,
}: {
  scrollProgress?: number;
  onReady?: () => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(scrollProgress);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    progressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const lowHardware =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 2 &&
      window.innerWidth < 768;
    if (reducedMotion || lowHardware) {
      queueMicrotask(() => {
        setFallback(true);
        onReady?.();
      });
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => {
        setFallback(true);
        onReady?.();
      });
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;
    const maxDpr = window.innerWidth < 768 ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.6);

    // Controlled studio + orange rim lighting
    const ambient = new THREE.AmbientLight(0xf4f1ec, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(4, 5, 7);
    scene.add(keyLight);

    const orangeRim = new THREE.PointLight(0xf15a24, 18, 20);
    orangeRim.position.set(-2.5, 1.8, 3.5);
    scene.add(orangeRim);

    const backRim = new THREE.PointLight(0xff7b47, 10, 18);
    backRim.position.set(2.5, -2.5, -2.2);
    scene.add(backRim);

    const logoGroup = new THREE.Group();
    scene.add(logoGroup);

    // Subtle hexagonal wireframe orbit ring behind blades
    const ringGeo = new THREE.RingGeometry(2.65, 2.7, 6);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf15a24,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    const hexRing = new THREE.Mesh(ringGeo, ringMat);
    hexRing.position.z = -0.35;
    logoGroup.add(hexRing);

    const bladeMaterial = new THREE.MeshStandardMaterial({
      color: 0xf15a24,
      emissive: 0x6b1d05,
      emissiveIntensity: 0.45,
      metalness: 0.32,
      roughness: 0.28,
    });

    interface BladeState {
      mesh: THREE.Mesh;
      startPos: THREE.Vector3;
      startRot: THREE.Euler;
    }

    const bladeStates: BladeState[] = [];

    BLADE_COORDS.forEach((pts, idx) => {
      const shape = new THREE.Shape();
      pts.forEach(([x, y], i) => {
        const nx = (x - 50) * 0.044;
        const ny = (50 - y) * 0.044;
        if (i === 0) shape.moveTo(nx, ny);
        else shape.lineTo(nx, ny);
      });
      shape.closePath();

      const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.26,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.025,
        bevelThickness: 0.025,
      });
      extrudeGeo.translate(0, 0, -0.13);

      const mesh = new THREE.Mesh(extrudeGeo, bladeMaterial);
      const angle = (idx / 6) * Math.PI * 2;
      const startPos = new THREE.Vector3(
        Math.cos(angle) * 2.1,
        Math.sin(angle) * 2.1,
        (idx % 2 === 0 ? 1 : -1) * 1.8
      );
      const startRot = new THREE.Euler(
        (idx % 2 === 0 ? 1 : -1) * 0.85,
        0.65,
        angle * 0.4
      );

      mesh.position.copy(startPos);
      mesh.rotation.copy(startRot);
      logoGroup.add(mesh);
      bladeStates.push({ mesh, startPos, startRot });
    });

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const startTime = performance.now();
    let frameId = 0;
    onReady?.();

    const animate = (now: number) => {
      frameId = requestAnimationFrame(animate);
      const elapsed = (now - startTime) / 1000;
      // 1.35s smooth easeOutExpo assembly
      const rawT = Math.min(1, elapsed / 1.35);
      const easeT = rawT === 1 ? 1 : 1 - Math.pow(2, -10 * rawT);

      bladeStates.forEach((b, idx) => {
        b.mesh.position.lerpVectors(b.startPos, new THREE.Vector3(0, 0, 0), easeT);
        b.mesh.rotation.x = THREE.MathUtils.lerp(b.startRot.x, 0, easeT);
        b.mesh.rotation.y = THREE.MathUtils.lerp(b.startRot.y, 0, easeT);
        b.mesh.rotation.z = THREE.MathUtils.lerp(b.startRot.z, 0, easeT);
        // Micro breathing depth once assembled
        if (rawT >= 1) {
          b.mesh.position.z = Math.sin(elapsed * 1.4 + idx * 0.9) * 0.035;
        }
      });

      const scrollShift = progressRef.current;
      const targetRotY = pointerX * 0.32 + Math.sin(elapsed * 0.45) * 0.08;
      const targetRotX = -pointerY * 0.24 + scrollShift * 0.45;
      logoGroup.rotation.y = THREE.MathUtils.lerp(
        logoGroup.rotation.y,
        targetRotY,
        0.06
      );
      logoGroup.rotation.x = THREE.MathUtils.lerp(
        logoGroup.rotation.x,
        targetRotX,
        0.06
      );
      logoGroup.rotation.z = -scrollShift * 0.35;

      hexRing.rotation.z = elapsed * 0.14;
      orangeRim.position.x = pointerX * 3.0;
      orangeRim.position.y = -pointerY * 3.0;

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, [onReady]);

  if (fallback) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <img
          src="/images/csa-mark.png"
          alt="CSA Geometric Logo"
          className="w-64 h-64 sm:w-80 sm:h-80 object-contain drop-shadow-[0_0_48px_rgba(241,90,36,0.35)]"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D CSA Geometric Logo Assembly"
      className="w-full h-full min-h-[300px] sm:min-h-[420px]"
    />
  );
}
