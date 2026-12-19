"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Compass } from "lucide-react";
import { CSA_BLADE_POLYGONS, CSALogoMark } from "@/components/brand/CSALogoMark";
import { MagneticLink } from "@/components/ui/MagneticButton";

const HeroCanvas3D = dynamic(
  () => import("@/components/home/HeroCanvas3D").then((m) => m.HeroCanvas3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <CSALogoMark size={240} className="opacity-90 drop-shadow-[0_0_48px_rgba(241,90,36,0.35)]" />
      </div>
    ),
  }
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      // Subtle motion-only entrance (never hides CTAs or copy at opacity: 0)
      gsap.from(".hero-stagger", {
        y: 16,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-blade-svg", {
        scale: 0.82,
        transformOrigin: "50% 50%",
        duration: 0.85,
        stagger: 0.05,
        ease: "back.out(1.3)",
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => setScrollRatio(self.progress),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92svh] lg:min-h-[100svh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden bg-[#090909] swiss-grid-bg"
    >
      {/* Restrained Aurora & Warm Orange Backlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 aurora-glow pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute right-[4%] top-[16%] w-[460px] h-[460px] rounded-full bg-[#F15A24]/16 blur-[140px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 z-10">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full bg-white/[0.04] border border-[#F15A24]/35 px-3.5 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F15A24] animate-pulse shrink-0" />
              <span className="font-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#F4F1EC] whitespace-nowrap">
                CSA · VIT Pune
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="hero-stagger font-display text-[2.65rem] sm:text-6xl xl:text-[4.85rem] font-bold tracking-[-0.035em] leading-[0.96] text-[#F4F1EC]">
                Turning Concepts <br />
                into{" "}
                <span className="font-editorial italic font-normal text-[#F15A24]">
                  Reality.
                </span>
              </h1>
              <p className="hero-stagger text-base sm:text-xl text-[#A8AAB2] max-w-xl leading-relaxed">
                A community of thinkers, developers and innovators building what
                comes next — anchored in engineering craft, peer-to-peer
                mentorship, and campus impact at Vishwakarma Institute of
                Technology, Pune.
              </p>
            </div>

            {/* Balanced CTAs */}
            <div className="hero-stagger flex flex-wrap items-center gap-3 pt-1">
              <MagneticLink
                href="/events"
                className="rounded-full bg-[#F15A24] hover:bg-[#ff6e3a] text-[#090909] font-semibold text-sm px-6 py-3.5 shadow-[0_0_32px_rgba(241,90,36,0.35)] transition-colors"
              >
                <span>Explore Events</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticLink>

              <MagneticLink
                href="/domains"
                className="rounded-full border border-white/20 hover:border-[#F15A24]/70 bg-white/[0.03] text-[#F4F1EC] font-semibold text-sm px-6 py-3.5 transition-colors"
              >
                <Compass className="w-4 h-4 text-[#F15A24]" />
                <span>Technical Domains</span>
              </MagneticLink>

              <MagneticLink
                href="/about"
                className="px-3 py-2 text-xs font-tech uppercase tracking-wider text-[#92949A] hover:text-[#F4F1EC] transition-colors"
              >
                <span>About CSA →</span>
              </MagneticLink>
            </div>

            {/* Sleek Architectural Ledger (No Clunky 2+1 Boxes) */}
            <div className="hero-stagger grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-5 border-t border-white/10 max-w-2xl">
              <div>
                <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#92949A]">
                  Institution
                </p>
                <p className="font-display text-sm font-semibold text-[#F4F1EC] mt-1">
                  VIT Pune · Comp. Eng.
                </p>
              </div>
              <div>
                <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#92949A]">
                  Flagship Programs
                </p>
                <p className="font-display text-sm font-semibold text-[#F4F1EC] mt-1">
                  CodeVerse&apos;26 &amp; Cyber Shield
                </p>
              </div>
              <div>
                <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#92949A]">
                  Editorial Series
                </p>
                <p className="font-display text-sm font-semibold text-[#F15A24] mt-1">
                  Beyond The Cutoff
                </p>
              </div>
            </div>
          </div>

          {/* Right Unboxed Spatial 3D Geometric Assembly */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[480px] aspect-square flex items-center justify-center">
              {/* Subtle Floating Architectural Reticle (Unboxed, No Clipped Bottom Bar) */}
              <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full opacity-[0.16] pointer-events-none"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="47"
                  stroke="#F4F1EC"
                  strokeWidth="0.25"
                  strokeDasharray="1.5 2.5"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="36"
                  stroke="#F15A24"
                  strokeWidth="0.2"
                  fill="none"
                />
                {CSA_BLADE_POLYGONS.map((pts, i) => (
                  <polygon
                    key={i}
                    points={pts}
                    fill="none"
                    stroke="#F15A24"
                    strokeWidth="0.35"
                    className="hero-blade-svg"
                  />
                ))}
              </svg>

              {/* Corner Swiss Crosshairs */}
              <span
                aria-hidden="true"
                className="absolute top-3 left-3 font-tech text-[10px] text-[#92949A]/70 select-none"
              >
                + CSA-HEX-06
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 font-tech text-[10px] text-[#F15A24]/80 select-none"
              >
                6-BLADE // SPATIAL +
              </span>

              {/* Live 3D Extruded Geometric Emblem */}
              <div className="relative w-full h-full z-[2]">
                <HeroCanvas3D scrollProgress={scrollRatio} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
