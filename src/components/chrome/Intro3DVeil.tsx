"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import * as THREE from "three";
import { CSALogoMark } from "@/components/brand/CSALogoMark";
import { cn } from "@/lib/utils";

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

const CURTAIN_TABS = ["#F15A24", "#F4F1EC", "#FF7B47", "#C94112"] as const;
const WORDMARK_LETTERS = ["C", "S", "A"] as const;

// Persists across SPA route transitions while playing on fresh page loads of "/"
let hasPlayedOnCurrentLoad = false;

export function Intro3DVeil() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"active" | "exiting" | "done">(() => {
    if (pathname !== "/" || hasPlayedOnCurrentLoad) return "done";
    return "active";
  });
  const [webglFallback, setWebglFallback] = useState(false);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);

  const dismiss = () => {
    hasPlayedOnCurrentLoad = true;
    setPhase((prev) => (prev === "active" ? "exiting" : prev));
  };

  useEffect(() => {
    if (phase === "done") return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      hasPlayedOnCurrentLoad = true;
      queueMicrotask(() => setPhase("done"));
      return;
    }

    hasPlayedOnCurrentLoad = true;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPhase((prev) => (prev === "active" ? "exiting" : prev));
      }
    };
    window.addEventListener("keydown", onKey);

    if (phase === "active") {
      const exitTimer = window.setTimeout(() => {
        setPhase("exiting");
      }, 1500);
      return () => {
        window.removeEventListener("keydown", onKey);
        window.clearTimeout(exitTimer);
      };
    }

    const cleanupTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1150);

    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(cleanupTimer);
    };
  }, [phase]);

  // Lightweight 3D extruded 6-blade assembly inside the intro core
  useEffect(() => {
    if (phase === "done") return;
    const host = canvasHostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglFallback(true));
      return;
    }

    const size = 220;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 8.8);

    scene.add(new THREE.AmbientLight(0xf4f1ec, 0.8));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.7);
    keyLight.position.set(3.5, 4.5, 7);
    scene.add(keyLight);

    const orangeRim = new THREE.PointLight(0xf15a24, 22, 18);
    orangeRim.position.set(-2.5, 2, 3.8);
    scene.add(orangeRim);

    const group = new THREE.Group();
    scene.add(group);

    // Subtle 3D orbital wireframe ring
    const ringGeo = new THREE.RingGeometry(2.55, 2.6, 6);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf15a24,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const hexRing = new THREE.Mesh(ringGeo, ringMat);
    hexRing.position.z = -0.35;
    group.add(hexRing);

    const mat = new THREE.MeshStandardMaterial({
      color: 0xf15a24,
      emissive: 0x5c1804,
      emissiveIntensity: 0.45,
      metalness: 0.35,
      roughness: 0.25,
    });

    interface IntroBlade {
      mesh: THREE.Mesh;
      startPos: THREE.Vector3;
      startRot: THREE.Euler;
    }

    const blades: IntroBlade[] = BLADE_COORDS.map((pts, idx) => {
      const shape = new THREE.Shape();
      pts.forEach(([x, y], i) => {
        const nx = (x - 50) * 0.044;
        const ny = (50 - y) * 0.044;
        if (i === 0) shape.moveTo(nx, ny);
        else shape.lineTo(nx, ny);
      });
      shape.closePath();

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.32,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.025,
        bevelThickness: 0.025,
      });
      geo.translate(0, 0, -0.16);

      const mesh = new THREE.Mesh(geo, mat);
      const angle = (idx / 6) * Math.PI * 2;
      const startPos = new THREE.Vector3(
        Math.cos(angle) * 3.1,
        Math.sin(angle) * 3.1,
        (idx % 2 === 0 ? 1 : -1) * 2.4
      );
      const startRot = new THREE.Euler(
        (idx % 2 === 0 ? 1 : -1) * 1.4,
        0.9,
        angle * 0.65
      );
      mesh.position.copy(startPos);
      mesh.rotation.copy(startRot);
      group.add(mesh);
      return { mesh, startPos, startRot };
    });

    const t0 = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const elapsed = (now - t0) / 1000;
      const raw = Math.min(1, elapsed / 1.05);
      const ease = raw === 1 ? 1 : 1 - Math.pow(2, -10 * raw);

      blades.forEach((b, idx) => {
        const staggered = Math.min(1, Math.max(0, (elapsed - idx * 0.045) / 0.85));
        const bEase =
          staggered === 1 ? 1 : 1 - Math.pow(2, -10 * staggered);
        b.mesh.position.lerpVectors(
          b.startPos,
          new THREE.Vector3(0, 0, 0),
          bEase
        );
        b.mesh.rotation.x = THREE.MathUtils.lerp(b.startRot.x, 0, bEase);
        b.mesh.rotation.y = THREE.MathUtils.lerp(b.startRot.y, 0, bEase);
        b.mesh.rotation.z = THREE.MathUtils.lerp(b.startRot.z, 0, bEase);
      });

      // Dramatic 3D tilt settle + gentle spin
      group.rotation.y = THREE.MathUtils.lerp(-0.65, 0.12, ease) + elapsed * 0.18;
      group.rotation.x = THREE.MathUtils.lerp(0.45, -0.08, ease);
      hexRing.rotation.z = elapsed * 0.45;
      camera.position.z = THREE.MathUtils.lerp(10.2, 8.4, ease);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      renderer.dispose();
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      role="region"
      aria-label="CSA 3D Introduction"
      className="fixed inset-0 z-[130] pointer-events-auto select-none overflow-hidden"
    >
      {/* 4 Staggered Curtain Wipe Columns (inspired by cesac.in) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-4 pointer-events-none"
      >
        {CURTAIN_TABS.map((tabColor, idx) => (
          <div
            key={tabColor}
            className="relative h-full bg-[#090909] border-r border-white/[0.04] last:border-r-0 will-change-transform"
            style={{
              transform:
                phase === "exiting"
                  ? "translate3d(0, calc(-100% - 24vh), 0)"
                  : "translate3d(0, 0, 0)",
              transition: `transform 920ms cubic-bezier(0.76, 0, 0.24, 1) ${
                idx * 75
              }ms`,
            }}
          >
            {/* Rounded-bottom colored trailing tab */}
            <div
              className="absolute left-0 right-0 top-full h-[22vh] rounded-b-[24px] sm:rounded-b-[32px]"
              style={{ backgroundColor: tabColor }}
            />
          </div>
        ))}
      </div>

      {/* Centered 3D Emblem + Staggered Wordmark + Progress Bar */}
      <div
        className={cn(
          "relative z-10 h-full w-full flex flex-col items-center justify-center px-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          phase === "exiting" && "opacity-0 -translate-y-6 scale-95"
        )}
      >
        <div className="relative flex flex-col items-center">
          {/* Ambient radial orange backlight */}
          <div className="absolute -inset-8 rounded-full bg-[#F15A24]/18 blur-3xl pointer-events-none" />

          {/* 3D Extruded CSA Mark Stage */}
          <div className="relative w-[220px] h-[220px] flex items-center justify-center">
            {webglFallback ? (
              <CSALogoMark size={136} />
            ) : (
              <div ref={canvasHostRef} className="w-[220px] h-[220px]" />
            )}
          </div>

          {/* Clipped Per-Letter Wordmark Reveal */}
          <div className="flex items-center gap-2 overflow-hidden mt-1">
            {WORDMARK_LETTERS.map((char, idx) => (
              <span key={char} className="overflow-hidden inline-block">
                <span
                  className="inline-block font-display text-3xl sm:text-4xl font-bold tracking-[0.18em] text-[#F4F1EC] animate-[csa-rise_650ms_cubic-bezier(0.16,1,0.3,1)_both]"
                  style={{ animationDelay: `${260 + idx * 70}ms` }}
                >
                  {char}
                </span>
              </span>
            ))}
          </div>

          {/* Horizontal Signature Bar */}
          <div className="mt-3 w-32 h-[3px] rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-full bg-[#F15A24] origin-left animate-[csa-bar_1150ms_cubic-bezier(0.16,1,0.3,1)_both]" />
          </div>

          <p className="mt-3 font-tech text-[10px] uppercase tracking-[0.24em] text-[#92949A] animate-[csa-fade_700ms_ease-out_350ms_both]">
            VIT PUNE · TURNING CONCEPTS INTO REALITY
          </p>
        </div>

        {/* Skip Intro Trigger */}
        <button
          type="button"
          onClick={dismiss}
          className="mt-10 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#F15A24] hover:text-[#F15A24] px-4 py-1.5 font-tech text-[10px] uppercase tracking-[0.2em] text-[#92949A] transition-colors"
        >
          Skip Intro · ESC
        </button>
      </div>
    </div>
  );
}
