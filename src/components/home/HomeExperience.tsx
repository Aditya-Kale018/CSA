"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Shield,
  Trophy,
  Sparkles,
  Calendar,
  MapPin,
  ExternalLink,
  Layers,
} from "lucide-react";
import type { CsaDatabase, GalleryItem } from "@/lib/types";
import { HeroSection } from "@/components/home/HeroSection";
import { Reveal, KineticLine } from "@/components/motion/Reveal";
import { MagneticLink } from "@/components/ui/MagneticButton";
import { Modal } from "@/components/ui/Modal";
import { getInitials } from "@/lib/initials";

const PILLARS = [
  {
    num: "01",
    title: "Learn",
    summary:
      "Peer-led technical clinics like Cyber Shield and candid alumni guidance in Beyond The Cutoff.",
    tag: "Peer Mentorship",
  },
  {
    num: "02",
    title: "Compete",
    summary:
      "Algorithmic and engineering pressure-tests including CodeVerse'26 Competitive and Blind Coding.",
    tag: "Contests & Sprints",
  },
  {
    num: "03",
    title: "Build",
    summary:
      "Student-engineered web platforms, AI prototypes, defensive security labs, and open campus tools.",
    tag: "Applied Craft",
  },
  {
    num: "04",
    title: "Connect",
    summary:
      "Bridging VIT Pune students with industry practitioners, senior mentors, and cross-year build teams.",
    tag: "Community Network",
  },
];

export function HomeExperience({ data }: { data: CsaDatabase }) {
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const featuredEvents = data.events.filter((e) => e.featured).slice(0, 4);
  const featuredProjects = data.projects.slice(0, 4);
  const facultyTeam = data.team.filter((m) => m.vertical === "faculty");
  const studentLeaders = data.team.filter((m) => m.vertical !== "faculty");
  const primaryGallery = data.gallery[0];
  const secondaryGallery = data.gallery.slice(1, 4);

  return (
    <div className="flex flex-col">
      {/* 1. UNBOXED SPATIAL HERO */}
      <HeroSection />

      {/* 2. ABOUT CSA — SCULPTED WARM EDITORIAL SHEET (No Box-in-Box) */}
      <section className="editorial-light relative -mt-6 rounded-t-[2rem] sm:rounded-t-[3rem] py-20 sm:py-28 shadow-[0_-24px_80px_rgba(0,0,0,0.6)] z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <span className="inline-flex items-center gap-2 font-tech text-[11px] uppercase tracking-[0.22em] text-[#c94112] font-semibold">
                  01 / About CSA
                </span>
              </Reveal>

              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.04] text-[#090909]">
                <KineticLine text="A student-led engineering collective at VIT Pune." />
              </h2>

              <Reveal delay={0.08}>
                <p className="text-base sm:text-lg text-[#090909]/75 leading-relaxed max-w-2xl">
                  The Computer Student Association (CSA) at Vishwakarma
                  Institute of Technology, Pune brings together curious
                  programmers, system builders, and technical leaders who
                  believe university learning comes alive outside static
                  textbooks.
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="flex flex-wrap gap-3 pt-2">
                  <MagneticLink
                    href="/about"
                    className="rounded-full bg-[#090909] text-[#F4F1EC] hover:bg-[#17191D] px-6 py-3 text-xs font-semibold transition-colors"
                  >
                    <span>Read Our Story</span>
                    <ArrowUpRight className="w-4 h-4 text-[#F15A24]" />
                  </MagneticLink>
                  <MagneticLink
                    href="/team"
                    className="rounded-full border border-black/25 hover:border-[#090909] text-[#090909] px-6 py-3 text-xs font-semibold transition-colors"
                  >
                    <span>Meet Core Team 2026–27</span>
                  </MagneticLink>
                </div>
              </Reveal>
            </div>

            {/* Clean Swiss Specification Ledger + Pure Geometric Mark */}
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="border-t-2 border-[#090909] pt-6 space-y-6">
                  <div className="flex items-center gap-5">
                    <div className="w-20 h-20 rounded-2xl bg-[#090909] p-3.5 shrink-0 flex items-center justify-center shadow-lg">
                      <img
                        src="/images/csa-mark.png"
                        alt="CSA Geometric Emblem"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#c94112] font-semibold">
                        Identity &amp; Mandate
                      </p>
                      <p className="font-display text-xl font-bold text-[#090909] mt-0.5">
                        Computer Student Association
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-black/12 text-xs sm:text-sm border-y border-black/12">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="font-tech uppercase text-[11px] text-[#090909]/60">
                        Institution
                      </dt>
                      <dd className="font-semibold text-[#090909] text-right">
                        VIT Pune (Autonomous)
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="font-tech uppercase text-[11px] text-[#090909]/60">
                        Department
                      </dt>
                      <dd className="font-semibold text-[#090909] text-right">
                        Computer Engineering
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="font-tech uppercase text-[11px] text-[#090909]/60">
                        Faculty Advisor
                      </dt>
                      <dd className="font-semibold text-[#090909] text-right">
                        Dr. Shailaja Uke
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="font-tech uppercase text-[11px] text-[#090909]/60">
                        Core Tenure
                      </dt>
                      <dd className="font-semibold text-[#c94112] text-right">
                        2026–27 Committee
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISION & MISSION LEDGER + 4. FOUR PILLARS (De-Boxed Swiss Editorial) */}
      <section className="py-20 sm:py-28 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
          {/* Split Editorial Ledger (Replaces Twin Dark Boxes) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/12 border-y border-white/12">
            <Reveal className="py-10 lg:pr-12 space-y-5">
              <div className="flex items-baseline justify-between">
                <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                  02 / Vision
                </span>
                <span className="font-display text-4xl font-bold text-white/10">
                  02
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EC]">
                Future-ready thinkers building in community.
              </h3>
              <ul className="space-y-3 text-sm text-[#A8AAB2]">
                <li>
                  <span className="text-[#F15A24] mr-2">—</span>Foster
                  innovation &amp; creativity across student builders.
                </li>
                <li>
                  <span className="text-[#F15A24] mr-2">—</span>Build a
                  collaborative, welcoming engineering culture.
                </li>
                <li>
                  <span className="text-[#F15A24] mr-2">—</span>Encourage
                  technical rigor beyond classroom theory.
                </li>
                <li>
                  <span className="text-[#F15A24] mr-2">—</span>Inspire
                  students prepared for real-world engineering challenges.
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="py-10 lg:pl-12 space-y-5">
              <div className="flex items-baseline justify-between">
                <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                  03 / Mission &amp; Aim
                </span>
                <span className="font-display text-4xl font-bold text-white/10">
                  03
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EC]">
                Turn ideas into tangible technical impact.
              </h3>
              <ul className="space-y-3 text-sm text-[#A8AAB2]">
                <li>
                  <span className="text-[#F15A24] mr-2">—</span>Connect
                  students with industry sessions, alumni, and mentors.
                </li>
                <li>
                  <span className="text-[#F15A24] mr-2">—</span>Promote
                  peer-to-peer learning across code, systems, and security.
                </li>
                <li>
                  <span className="text-[#F15A24] mr-2">—</span>Turn conceptual
                  projects into shipped prototypes.
                </li>
                <li>
                  <span className="text-[#F15A24] mr-2">—</span>Strengthen the
                  VIT Pune developer ecosystem.
                </li>
              </ul>
            </Reveal>
          </div>

          {/* 4 Pillars: Minimalist Hairline Columns */}
          <div className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                  04 / How CSA Operates
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-[#F4F1EC]">
                  Four pillars every member turns up for.
                </h2>
              </div>
              <Link
                href="/domains"
                className="text-xs font-tech uppercase tracking-wider text-[#92949A] hover:text-[#F15A24] transition-colors"
              >
                Explore Technical Tracks →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={idx * 0.05}>
                  <div className="group border-t-2 border-white/15 hover:border-[#F15A24] pt-6 transition-colors space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-3xl font-bold text-[#F15A24]">
                        {pillar.num}
                      </span>
                      <span className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#92949A]">
                        {pillar.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#F4F1EC]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#92949A] leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED EVENTS (Poster-Led Editorial Showcase) */}
      <section className="py-20 sm:py-28 bg-[#111317] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                05 / Events &amp; Programs
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold mt-2 text-[#F4F1EC]">
                Competitions, clinics &amp;{" "}
                <span className="font-editorial italic font-normal text-[#F15A24]">
                  flagships.
                </span>
              </h2>
            </div>
            <MagneticLink
              href="/events"
              className="rounded-full border border-white/20 hover:border-[#F15A24] px-5 py-2.5 text-xs font-semibold text-[#F4F1EC]"
            >
              <span>View All Events</span>
              <ArrowUpRight className="w-4 h-4 text-[#F15A24]" />
            </MagneticLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredEvents.map((ev, idx) => (
              <Reveal key={ev.id} delay={idx * 0.05}>
                <Link
                  href={`/events/${ev.slug}`}
                  className="group block h-full rounded-3xl overflow-hidden bg-[#17191D] border border-white/10 hover:border-[#F15A24]/60 transition-all"
                >
                  <div className="relative aspect-[3/2] bg-[#090909] overflow-hidden border-b border-white/10">
                    <img
                      src={ev.posterUrl}
                      alt={ev.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="font-tech text-[10px] uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[#090909]/85 backdrop-blur-md border border-white/15 text-[#F4F1EC]">
                        {ev.category}
                      </span>
                      <span
                        className={`font-tech text-[10px] uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-md border ${
                          ev.status === "upcoming"
                            ? "bg-[#F15A24] text-[#090909] border-[#F15A24] font-semibold"
                            : "bg-[#090909]/85 text-emerald-300 border-emerald-500/40"
                        }`}
                      >
                        {ev.status === "upcoming"
                          ? "Upcoming · Open"
                          : "Completed"}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 space-y-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#F4F1EC] group-hover:text-[#F15A24] transition-colors">
                        {ev.title}
                      </h3>
                      <p className="text-sm text-[#A8AAB2] mt-1">{ev.tagline}</p>
                    </div>
                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#92949A]">
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#F15A24]" />
                          {ev.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#F15A24]" />
                          {ev.venue}
                        </span>
                      </div>
                      <span className="font-semibold text-[#F4F1EC] group-hover:text-[#F15A24] inline-flex items-center gap-1">
                        {ev.registrationOpen ? "Register" : "Archive"}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TECHNICAL DOMAINS (Differentiated Bento Contrast) */}
      <section className="py-20 sm:py-28 bg-[#090909] swiss-grid-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                06 / Technical Domains
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold mt-2 text-[#F4F1EC]">
                Exploration tracks, not silos.
              </h2>
              <p className="text-sm text-[#92949A] mt-2 max-w-xl">
                Student-led peer study groups and workshop tracks across five
                disciplines (distinct from official academic departments).
              </p>
            </div>
            <Link
              href="/domains"
              className="text-xs font-tech uppercase tracking-wider text-[#F15A24] hover:underline"
            >
              Deep Dive Domains →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Tile 1: Wide Flagship Dark Glass */}
            <Reveal className="md:col-span-7">
              <Link
                href="/domains"
                className="hud-corners block h-full rounded-3xl bg-[#14161A] border border-white/12 hover:border-[#F15A24]/60 p-7 sm:p-8 transition-all group"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="p-3 rounded-2xl bg-[#090909] border border-white/10">
                    <Code2 className="w-6 h-6 text-[#F15A24]" />
                  </span>
                  <span className="font-tech text-[11px] tracking-[0.2em] text-[#92949A]">
                    TRK-01 // SYSTEMS
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EC] group-hover:text-[#F15A24] transition-colors">
                  Development &amp; Architecture
                </h3>
                <p className="text-sm sm:text-base text-[#92949A] mt-2 max-w-lg leading-relaxed">
                  Full-stack web systems, typed APIs, PostgreSQL schemas, and
                  production cloud tooling built for real student workflows.
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {["Next.js", "TypeScript", "Distributed Systems"].map((t) => (
                    <span
                      key={t}
                      className="font-tech text-[10px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#F4F1EC]/85"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>

            {/* Tile 2: High-Contrast CSA Orange Focal Bento */}
            <Reveal delay={0.05} className="md:col-span-5">
              <Link
                href="/domains"
                className="block h-full rounded-3xl bg-[#F15A24] text-[#090909] p-7 sm:p-8 transition-transform hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="p-3 rounded-2xl bg-[#090909] text-[#F15A24]">
                    <Cpu className="w-6 h-6" />
                  </span>
                  <span className="font-tech text-[11px] tracking-[0.2em] text-[#090909]/70 font-bold">
                    TRK-02 // APPLIED AI
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  AI &amp; Machine Learning
                </h3>
                <p className="text-sm text-[#090909]/80 mt-2 leading-relaxed">
                  Applied ML pipelines, RAG architectures, vector retrieval, and
                  disciplined model evaluation beyond notebooks.
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {["PyTorch", "RAG", "Evaluation"].map((t) => (
                    <span
                      key={t}
                      className="font-tech text-[10px] px-3 py-1 rounded-full bg-[#090909]/12 border border-[#090909]/20 font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>

            {/* Tiles 3-5: Compact Architectural Bento */}
            {[
              {
                title: "Cybersecurity",
                code: "TRK-03",
                icon: <Shield className="w-5 h-5 text-[#F15A24]" />,
                desc: "AppSec, OWASP defense, cloud/IoT hardening, and ethical red teaming.",
                tags: ["OWASP", "Red Teaming"],
              },
              {
                title: "Competitive Programming",
                code: "TRK-04",
                icon: <Trophy className="w-5 h-5 text-[#F15A24]" />,
                desc: "Algorithmic rigor, graph theory, DP, and CodeVerse blind coding drills.",
                tags: ["C++", "Graphs & DP"],
              },
              {
                title: "Emerging Tech",
                code: "TRK-05",
                icon: <Layers className="w-5 h-5 text-[#F15A24]" />,
                desc: "Spatial 3D interfaces, edge/IoT telemetry, and developer tooling.",
                tags: ["WebGL", "Edge Systems"],
              },
            ].map((item, idx) => (
              <Reveal
                key={item.code}
                delay={0.08 + idx * 0.04}
                className="md:col-span-4"
              >
                <Link
                  href="/domains"
                  className="block h-full rounded-3xl bg-[#111317] border border-white/10 hover:border-[#F15A24]/55 p-6 transition-all group"
                >
                  <div className="flex items-center justify-between mb-5">
                    {item.icon}
                    <span className="font-tech text-[10px] text-[#92949A]">
                      {item.code}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F4F1EC] group-hover:text-[#F15A24] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#92949A] mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-5">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="font-tech text-[10px] px-2.5 py-0.5 rounded-full bg-white/5 text-[#F4F1EC]/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. STUDENT PROJECTS (Swiss Engineering Index List) */}
      <section className="py-20 sm:py-28 bg-[#111317] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                07 / Student Projects
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-[#F4F1EC]">
                Shipped prototypes &amp; open-source builds.
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs font-tech uppercase tracking-wider text-[#F15A24] hover:underline"
            >
              Full Project Index →
            </Link>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {featuredProjects.map((proj, idx) => (
              <Reveal key={proj.id} delay={idx * 0.04}>
                <div className="py-6 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center hover:bg-white/[0.02] px-2 transition-colors">
                  <div className="lg:col-span-4 space-y-1">
                    <span className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#F15A24]">
                      0{idx + 1} · {proj.domain}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#F4F1EC]">
                      {proj.title}
                    </h3>
                  </div>

                  <p className="lg:col-span-5 text-sm text-[#92949A] leading-relaxed">
                    {proj.summary}
                  </p>

                  <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-2">
                    {proj.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-tech text-[10px] px-2.5 py-1 rounded-full bg-[#17191D] border border-white/10 text-[#F4F1EC]/85"
                      >
                        {tech}
                      </span>
                    ))}
                    <Link
                      href="/projects"
                      aria-label={`Inspect ${proj.title}`}
                      className="p-2 rounded-full border border-white/15 hover:border-[#F15A24] text-[#F15A24] ml-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PEOPLE BEHIND CSA (Warm White Editorial Sheet with Clean Hierarchy) */}
      <section className="editorial-light py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#c94112] font-semibold">
                08 / People Behind CSA
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold mt-2 text-[#090909]">
                Faculty &amp; Core Committee{" "}
                <span className="font-editorial italic font-normal text-[#F15A24]">
                  2026–27.
                </span>
              </h2>
            </div>
            <MagneticLink
              href="/team"
              className="rounded-full bg-[#090909] text-[#F4F1EC] px-5 py-2.5 text-xs font-semibold"
            >
              <span>Full Committee Roster</span>
              <ArrowUpRight className="w-4 h-4 text-[#F15A24]" />
            </MagneticLink>
          </div>

          {/* Faculty Mentors Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-8 border-b border-black/15">
            {facultyTeam.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl bg-[#090909] text-[#F4F1EC] p-6 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#F15A24] text-[#090909] font-display font-bold text-base flex items-center justify-center shrink-0">
                  {getInitials(member.name)}
                </div>
                <div className="space-y-1">
                  <span className="font-tech text-[10px] uppercase tracking-wider text-[#F15A24]">
                    {member.role}
                  </span>
                  <h3 className="font-display text-lg font-bold">
                    {member.name}
                  </h3>
                  <p className="text-xs text-[#92949A]">{member.designation}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Core Committee Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentLeaders.map((member, idx) => {
              const isPresident = member.role.toLowerCase() === "president";
              return (
                <Reveal key={member.id} delay={idx * 0.04}>
                  <div
                    className={
                      isPresident
                        ? "rounded-2xl bg-[#090909] text-[#F4F1EC] p-5 border-2 border-[#F15A24] shadow-[0_14px_38px_rgba(241,90,36,0.22)] space-y-3 h-full"
                        : "border-t border-black/15 pt-5 space-y-3"
                    }
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={
                            isPresident
                              ? "w-10 h-10 rounded-full bg-[#F15A24] text-[#090909] font-display font-bold text-xs flex items-center justify-center shrink-0"
                              : "w-10 h-10 rounded-full bg-[#090909] text-[#F15A24] font-display font-bold text-xs flex items-center justify-center shrink-0"
                          }
                        >
                          {getInitials(member.name)}
                        </div>
                        <div>
                          <h3
                            className={
                              isPresident
                                ? "font-display text-base font-bold text-[#F4F1EC]"
                                : "font-display text-base font-bold text-[#090909]"
                            }
                          >
                            {member.name}
                          </h3>
                          <p
                            className={
                              isPresident
                                ? "text-xs text-[#F15A24] font-semibold"
                                : "text-xs text-[#090909]/65"
                            }
                          >
                            {member.role}
                          </p>
                        </div>
                      </div>
                      {isPresident ? (
                        <span className="font-tech text-[10px] uppercase px-2.5 py-0.5 rounded-full bg-[#F15A24] text-[#090909] font-bold">
                          ★ Lead
                        </span>
                      ) : (
                        <span className="font-tech text-[10px] uppercase text-[#c94112] font-semibold">
                          26–27
                        </span>
                      )}
                    </div>
                    <p
                      className={
                        isPresident
                          ? "text-xs sm:text-sm text-[#A8AAB2] leading-relaxed"
                          : "text-xs sm:text-sm text-[#090909]/75 leading-relaxed"
                      }
                    >
                      {member.bio}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. ACHIEVEMENTS & EDGE-FADED KINETIC MARQUEE */}
      <section className="py-20 sm:py-24 bg-[#090909] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                09 / Verified Milestones
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-[#F4F1EC]">
                Consistent execution, on record.
              </h2>
            </div>
            <Link
              href="/achievements"
              className="text-xs font-tech uppercase tracking-wider text-[#F15A24] hover:underline"
            >
              View Achievements →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.achievements.slice(0, 3).map((ach, idx) => (
              <Reveal key={ach.id} delay={idx * 0.05}>
                <div className="border-t-2 border-[#F15A24]/60 pt-5 space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-tech uppercase">
                    <span className="text-[#F15A24]">{ach.year}</span>
                    <span className="text-emerald-400">Verified Record</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F4F1EC]">
                    {ach.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#92949A] leading-relaxed">
                    {ach.description}
                  </p>
                  {ach.metric && (
                    <p className="font-tech text-[11px] text-[#F4F1EC]/85 pt-2">
                      {ach.metric}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Edge-Faded Kinetic Rails */}
        <div className="mt-14 space-y-3 border-y border-white/10 py-5 bg-[#111317] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="overflow-hidden">
            <div className="animate-marquee gap-3">
              {[...Array(2)].map((_, loopIdx) => (
                <div key={loopIdx} className="flex items-center gap-3 pr-3">
                  {[
                    "CODEVERSE'26",
                    "CYBER SHIELD",
                    "BEYOND THE CUTOFF",
                    "COMPETITIVE CODING",
                    "BLIND CODING",
                    "PEER MENTORSHIP",
                    "VIT PUNE · COMPUTER ENGINEERING",
                  ].map((item) => (
                    <span
                      key={`${loopIdx}-${item}`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#17191D] px-4 py-1.5 font-tech text-xs text-[#F4F1EC]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F15A24]" />
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden">
            <div className="animate-marquee-reverse gap-3">
              {[...Array(2)].map((_, loopIdx) => (
                <div key={loopIdx} className="flex items-center gap-3 pr-3">
                  {data.team.map((tm) => {
                    const isPresident = tm.role.toLowerCase() === "president";
                    return (
                      <span
                        key={`${loopIdx}-${tm.id}`}
                        className={
                          isPresident
                            ? "inline-flex items-center gap-2 rounded-full border border-[#F15A24] bg-[#F15A24] px-4 py-1.5 text-xs text-[#090909] font-bold shadow-[0_0_18px_rgba(241,90,36,0.35)]"
                            : "inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090909] px-4 py-1.5 text-xs text-[#92949A]"
                        }
                      >
                        <span
                          className={
                            isPresident
                              ? "text-[#090909] font-bold"
                              : "text-[#F4F1EC] font-medium"
                          }
                        >
                          {tm.name}
                        </span>
                        <span
                          className={
                            isPresident
                              ? "text-[#090909]/85 font-tech text-[10px] uppercase"
                              : "text-[#F15A24] font-tech text-[10px]"
                          }
                        >
                          {isPresident ? "★ President" : tm.role}
                        </span>
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. VISUAL ARCHIVE (Asymmetric Editorial Poster Showcase) */}
      <section className="py-20 sm:py-28 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                10 / Visual Archive
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-[#F4F1EC]">
                Key visuals &amp; event highlights.
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-xs font-tech uppercase tracking-wider text-[#F15A24] hover:underline"
            >
              Open Full Gallery →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {primaryGallery && (
              <button
                type="button"
                onClick={() => setLightboxItem(primaryGallery)}
                className="lg:col-span-7 group relative rounded-3xl overflow-hidden border border-white/10 hover:border-[#F15A24]/60 bg-[#111317] text-left transition-all aspect-[16/10] lg:aspect-auto lg:min-h-[380px]"
              >
                <img
                  src={primaryGallery.imageUrl}
                  alt={primaryGallery.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent p-6 flex flex-col justify-end">
                  <span className="font-tech text-[10px] uppercase tracking-wider text-[#F15A24]">
                    {primaryGallery.album} · {primaryGallery.date}
                  </span>
                  <p className="font-display text-xl font-bold text-[#F4F1EC] mt-0.5">
                    {primaryGallery.title}
                  </p>
                </div>
              </button>
            )}

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              {secondaryGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group flex items-center gap-4 rounded-2xl bg-[#111317] border border-white/10 hover:border-[#F15A24]/60 p-3 text-left transition-all"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-28 h-20 rounded-xl object-cover shrink-0 border border-white/10 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="min-w-0">
                    <span className="font-tech text-[10px] uppercase tracking-wider text-[#F15A24]">
                      {item.album}
                    </span>
                    <p className="font-display text-sm font-bold text-[#F4F1EC] mt-0.5 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#92949A] line-clamp-2 mt-0.5">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. COMMUNITY CTA */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 bg-[#090909]">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="relative rounded-3xl bg-[#17191D] border border-[#F15A24]/35 p-8 sm:p-14 overflow-hidden aurora-glow">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F15A24]/15 border border-[#F15A24]/40 px-3.5 py-1 text-[11px] font-tech uppercase tracking-[0.2em] text-[#F15A24]">
                    <Sparkles className="w-3.5 h-3.5" />
                    11 / Connect With CSA VIT Pune
                  </div>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F1EC]">
                    Ready to build what comes{" "}
                    <span className="font-editorial italic font-normal text-[#F15A24]">
                      next?
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base text-[#92949A] max-w-2xl leading-relaxed">
                    Whether you participate in flagship coding contests, attend
                    speaker clinics, or collaborate on campus initiatives — CSA
                    is built for curious builders across VIT Pune.
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                  <MagneticLink
                    href="/events"
                    className="rounded-full bg-[#F15A24] hover:bg-[#ff6e3a] text-[#090909] font-semibold text-sm px-6 py-3.5 shadow-[0_0_28px_rgba(241,90,36,0.4)]"
                  >
                    <span>Explore Events</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </MagneticLink>
                  <MagneticLink
                    href="/contact"
                    className="rounded-full border border-white/20 hover:border-white/50 text-[#F4F1EC] font-semibold text-sm px-5 py-3.5"
                  >
                    <span>Contact Team</span>
                  </MagneticLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Modal
        open={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        title={lightboxItem?.title || ""}
        subtitle={
          lightboxItem ? `${lightboxItem.album} · ${lightboxItem.date}` : ""
        }
      >
        {lightboxItem && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#090909] border border-white/10 overflow-hidden">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="w-full max-h-[60vh] object-contain"
              />
            </div>
            <p className="text-sm text-[#92949A] leading-relaxed">
              {lightboxItem.caption}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
