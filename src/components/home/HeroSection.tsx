"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Sparkles, Terminal } from "lucide-react";
import { CSALogoMark, CSA_BLADE_POLYGONS } from "@/components/brand/CSALogoMark";
import { HeroCanvas3D } from "@/components/home/HeroCanvas3D";
import { MagneticLink } from "@/components/ui/MagneticButton";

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

      gsap.from(".hero-stagger", {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-blade-svg", {
        scale: 0.6,
        opacity: 0,
        transformOrigin: "50% 50%",
        duration: 0.9,
        stagger: 0.06,
        ease: "back.out(1.4)",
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
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-[#090909] swiss-grid-bg"
    >
      {/* Restrained Liquid Glass / Aurora Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 aurora-glow pointer-events-none"
      />

      {/* Subtle radial glow behind geometric emblem */}
      <div
        aria-hidden="true"
        className="absolute right-[8%] top-[22%] w-[420px] h-[420px] rounded-full bg-[#F15A24]/12 blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full glass-panel px-4 py-1.5 border border-[#F15A24]/35">
              <span className="w-2 h-2 rounded-full bg-[#F15A24] animate-pulse" />
              <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F4F1EC]">
                Computer Student Association · VIT Pune
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="hero-stagger font-display text-4xl sm:text-6xl xl:text-[4.6rem] font-bold tracking-[-0.03em] leading-[0.98] text-[#F4F1EC]">
                Turning Concepts <br />
                into{" "}
                <span className="font-editorial italic font-normal text-[#F15A24]">
                  Reality.
                </span>
              </h1>
              <p className="hero-stagger text-base sm:text-xl text-[#92949A] max-w-xl leading-relaxed">
                A community of thinkers, developers and innovators building what
                comes next — anchored in engineering craft, peer-to-peer
                mentorship, and campus impact at VIT Pune.
              </p>
            </div>

            {/* CTAs */}
            <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-1">
              <MagneticLink
                href="/events"
                className="rounded-full bg-[#F15A24] hover:bg-[#ff6e3a] text-[#090909] font-semibold text-sm px-6 py-3.5 shadow-[0_0_32px_rgba(241,90,36,0.38)] transition-colors"
              >
                <span>Explore Events</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticLink>

              <MagneticLink
                href="/domains"
                className="rounded-full glass-panel border border-white/15 hover:border-[#F15A24]/60 text-[#F4F1EC] font-semibold text-sm px-6 py-3.5 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#F15A24]" />
                <span>Technical Domains</span>
              </MagneticLink>

              <MagneticLink
                href="/about"
                className="rounded-full px-4 py-3 text-xs font-tech uppercase tracking-wider text-[#92949A] hover:text-[#F4F1EC] transition-colors"
              >
                <span>About Association →</span>
              </MagneticLink>
            </div>

            {/* HUD Verified Telemetry Strip */}
            <div className="hero-stagger grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 max-w-xl">
              <div className="hud-corners rounded-xl bg-[#17191D]/80 border border-white/10 px-4 py-3">
                <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#92949A]">
                  Identity
                </p>
                <p className="font-display text-sm font-semibold text-[#F4F1EC] mt-1">
                  VIT Pune · Comp. Eng.
                </p>
              </div>
              <div className="hud-corners rounded-xl bg-[#17191D]/80 border border-white/10 px-4 py-3">
                <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#92949A]">
                  Flagship Track
                </p>
                <p className="font-display text-sm font-semibold text-[#F4F1EC] mt-1">
                  CodeVerse&apos;26 &amp; Cyber Shield
                </p>
              </div>
              <div className="hud-corners col-span-2 sm:col-span-1 rounded-xl bg-[#17191D]/80 border border-white/10 px-4 py-3">
                <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#92949A]">
                  Series
                </p>
                <p className="font-display text-sm font-semibold text-[#F15A24] mt-1">
                  Beyond The Cutoff
                </p>
              </div>
            </div>
          </div>

          {/* Right Spatial 3D + Geometric Assembly Stage */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[440px] aspect-square rounded-3xl glass-panel border border-white/10 p-4 sm:p-6 overflow-hidden shadow-2xl">
              {/* HUD Corner Annotations */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-tech uppercase tracking-[0.2em] text-[#92949A] pointer-events-none z-10">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-[#F15A24]" />
                  CSA-HEX-06
                </span>
                <span className="text-[#F15A24]">CORE // LIVE</span>
              </div>

              {/* Background SVG Precision Reticle */}
              <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full opacity-[0.12] pointer-events-none p-8"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="47"
                  stroke="#F4F1EC"
                  strokeWidth="0.3"
                  strokeDasharray="2 2"
                  fill="none"
                />
                {CSA_BLADE_POLYGONS.map((pts, i) => (
                  <polygon
                    key={i}
                    points={pts}
                    fill="none"
                    stroke="#F15A24"
                    strokeWidth="0.5"
                    className="hero-blade-svg"
                  />
                ))}
              </svg>

              {/* 3D Extruded Geometric Assembly */}
              <div className="relative w-full h-full z-[2]">
                <HeroCanvas3D scrollProgress={scrollRatio} />
              </div>

              {/* Bottom Original Mark Badge */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl bg-[#090909]/80 backdrop-blur-md border border-white/10 px-3.5 py-2 z-10">
                <div className="flex items-center gap-2.5">
                  <CSALogoMark size={20} variant="image" />
                  <span className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#F4F1EC]">
                    Original 6-Blade Emblem
                  </span>
                </div>
                <span className="font-tech text-[10px] text-[#92949A]">
                  Interactive 3D
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
