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
  BookOpen,
  Hammer,
  Network,
  Swords,
  Calendar,
  MapPin,
  CheckCircle2,
  ExternalLink,
  Layers,
} from "lucide-react";
import type { CsaDatabase, GalleryItem } from "@/lib/types";
import { HeroSection } from "@/components/home/HeroSection";
import { CSALogoMark } from "@/components/brand/CSALogoMark";
import { Reveal, KineticLine } from "@/components/motion/Reveal";
import { MagneticLink } from "@/components/ui/MagneticButton";
import { Modal } from "@/components/ui/Modal";

const PILLARS = [
  {
    num: "01",
    title: "Learn",
    icon: <BookOpen className="w-5 h-5 text-[#F15A24]" />,
    summary:
      "Peer-to-peer workshops, speaker clinics like Cyber Shield, and alumni guidance through Beyond The Cutoff.",
    tag: "Peer Mentorship",
  },
  {
    num: "02",
    title: "Compete",
    icon: <Swords className="w-5 h-5 text-[#F15A24]" />,
    summary:
      "High-rigor algorithmic & engineering battles including CodeVerse'26 Competitive and Blind Coding.",
    tag: "Contests & Hackathons",
  },
  {
    num: "03",
    title: "Build",
    icon: <Hammer className="w-5 h-5 text-[#F15A24]" />,
    summary:
      "Student-led software engineering, AI prototypes, security labs, and open-source campus infrastructure.",
    tag: "Applied Engineering",
  },
  {
    num: "04",
    title: "Connect",
    icon: <Network className="w-5 h-5 text-[#F15A24]" />,
    summary:
      "Bridging VIT Pune students with industry practitioners, senior alumni, and collaborative build teams.",
    tag: "Ecosystem & Outreach",
  },
];

const DOMAINS_BENTO = [
  {
    title: "Development",
    code: "TRK-01",
    span: "md:col-span-2",
    icon: <Code2 className="w-5 h-5 text-[#F15A24]" />,
    desc: "Full-stack web systems, APIs, cloud deployment, and developer tooling built for real student workflows.",
    tags: ["Next.js", "TypeScript", "Distributed Systems"],
  },
  {
    title: "AI & Machine Learning",
    code: "TRK-02",
    span: "md:col-span-1",
    icon: <Cpu className="w-5 h-5 text-[#F15A24]" />,
    desc: "Applied ML, RAG architectures, computer vision, and reproducible evaluation.",
    tags: ["PyTorch", "LLMs", "MLOps"],
  },
  {
    title: "Cybersecurity",
    code: "TRK-03",
    span: "md:col-span-1",
    icon: <Shield className="w-5 h-5 text-[#F15A24]" />,
    desc: "AppSec, ethical hacking, cloud/IoT defense, and red-teaming foundations.",
    tags: ["OWASP", "Red Teaming", "Cloud Sec"],
  },
  {
    title: "Competitive Programming",
    code: "TRK-04",
    span: "md:col-span-1",
    icon: <Trophy className="w-5 h-5 text-[#F15A24]" />,
    desc: "Data structures, algorithms, blind coding drills, and contest problem solving.",
    tags: ["C++", "Graphs", "DP"],
  },
  {
    title: "Emerging Technologies",
    code: "TRK-05",
    span: "md:col-span-1",
    icon: <Layers className="w-5 h-5 text-[#F15A24]" />,
    desc: "Spatial computing, edge/IoT systems, Web3 verification, and next-gen interfaces.",
    tags: ["WebGL", "Edge IoT", "Systems"],
  },
];

export function HomeExperience({ data }: { data: CsaDatabase }) {
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const featuredEvents = data.events.filter((e) => e.featured).slice(0, 4);
  const featuredProjects = data.projects.slice(0, 3);
  const previewTeam = data.team.slice(0, 6);
  const previewGallery = data.gallery.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* 1. CINEMATIC HERO */}
      <HeroSection />

      {/* 2. ABOUT CSA INTRODUCTION (Swiss Editorial Warm-White Contrast Sheet) */}
      <section className="editorial-light py-20 sm:py-28 border-t border-black/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/5 px-3.5 py-1 font-tech text-[11px] uppercase tracking-[0.2em] text-[#090909]">
                  01 / About CSA
                </span>
              </Reveal>

              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-[#090909]">
                <KineticLine text="A student-led engineering collective at VIT Pune." />
              </h2>

              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-[#090909]/75 leading-relaxed max-w-2xl">
                  The Computer Student Association (CSA) at Vishwakarma
                  Institute of Technology, Pune brings together curious
                  programmers, system builders, and technical leaders who
                  believe university learning comes alive outside static
                  textbooks.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="flex flex-wrap gap-3 pt-2">
                  <MagneticLink
                    href="/about"
                    className="rounded-full bg-[#090909] text-[#F4F1EC] hover:bg-[#17191D] px-5 py-3 text-xs font-semibold transition-colors"
                  >
                    <span>Read Our Story</span>
                    <ArrowUpRight className="w-4 h-4 text-[#F15A24]" />
                  </MagneticLink>
                  <MagneticLink
                    href="/team"
                    className="rounded-full border border-black/20 hover:border-[#F15A24] text-[#090909] px-5 py-3 text-xs font-semibold transition-colors"
                  >
                    <span>Meet Core Team 2025–26</span>
                  </MagneticLink>
                </div>
              </Reveal>
            </div>

            {/* Original CSA Mark Editorial Showcase */}
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="rounded-3xl bg-[#090909] text-[#F4F1EC] p-7 sm:p-8 brutal-accent">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                    <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                      Official Identity
                    </span>
                    <span className="font-tech text-[11px] text-[#92949A]">
                      VIT PUNE
                    </span>
                  </div>
                  <div className="flex items-center justify-center py-4">
                    <img
                      src="/images/csa-logo-original.jpg"
                      alt="Original Computer Student Association Logo"
                      className="w-48 h-48 sm:w-56 sm:h-56 object-contain rounded-2xl border border-white/10"
                    />
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="font-tech text-[10px] uppercase text-[#92949A]">
                        Motto
                      </p>
                      <p className="font-semibold mt-0.5">
                        Turning Concepts into Reality
                      </p>
                    </div>
                    <div>
                      <p className="font-tech text-[10px] uppercase text-[#92949A]">
                        Mentorship
                      </p>
                      <p className="font-semibold mt-0.5">
                        Computer Engineering Dept.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION + 4. LEARN / COMPETE / BUILD / CONNECT PILLARS */}
      <section className="py-20 sm:py-28 bg-[#090909] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          {/* Mission & Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Reveal>
              <div className="h-full rounded-3xl bg-[#17191D] border border-white/10 p-7 sm:p-9 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                    02 / Our Vision
                  </span>
                  <span className="font-tech text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-[#92949A]">
                    @vitpune_csa
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EC]">
                  Future-ready thinkers building in community.
                </h3>
                <ul className="space-y-3 text-sm text-[#F4F1EC]/85">
                  {[
                    "Foster innovation & creativity across student builders.",
                    "Build a collaborative, welcoming engineering community.",
                    "Encourage technical excellence beyond classroom theory.",
                    "Inspire future-ready thinkers prepared for real-world challenges.",
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#F15A24] shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl bg-[#17191D] border border-white/10 p-7 sm:p-9 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                    03 / Our Mission &amp; Aim
                  </span>
                  <span className="font-tech text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-[#92949A]">
                    VIT PUNE
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EC]">
                  Turn ideas into tangible technical impact.
                </h3>
                <ul className="space-y-3 text-sm text-[#F4F1EC]/85">
                  {[
                    "Connect students with industry sessions, alumni, and opportunities.",
                    "Promote peer-to-peer learning across code, systems, and security.",
                    "Turn student concepts into shipped prototypes and real impact.",
                    "Create a stronger, tighter-knit campus tech ecosystem.",
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#F15A24] shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* 4 Pillars: Learn / Compete / Build / Connect */}
          <div className="space-y-8">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={idx * 0.06}>
                  <div className="neu-pad rounded-2xl p-6 h-full border border-white/10 hover:border-[#F15A24]/50 transition-all duration-300 flex flex-col justify-between group">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-tech text-xs text-[#92949A]">
                          {pillar.num}
                        </span>
                        <span className="p-2.5 rounded-xl bg-[#090909] border border-white/10 group-hover:border-[#F15A24]/50 transition-colors">
                          {pillar.icon}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#F4F1EC]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#92949A] leading-relaxed">
                        {pillar.summary}
                      </p>
                    </div>
                    <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#F15A24] pt-6">
                      {pillar.tag}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED EVENTS */}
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
              className="rounded-full glass-panel border border-white/15 hover:border-[#F15A24]/60 px-5 py-2.5 text-xs font-semibold text-[#F4F1EC]"
            >
              <span>View All Events</span>
              <ArrowUpRight className="w-4 h-4 text-[#F15A24]" />
            </MagneticLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredEvents.map((ev, idx) => (
              <Reveal key={ev.id} delay={idx * 0.06}>
                <Link
                  href={`/events/${ev.slug}`}
                  className="group block h-full rounded-3xl bg-[#17191D] border border-white/10 hover:border-[#F15A24]/60 p-6 sm:p-7 transition-all duration-300"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-tech text-[10px] uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#F4F1EC]">
                      {ev.category}
                    </span>
                    <div className="flex items-center gap-2">
                      {ev.isPlaceholder && (
                        <span className="font-tech text-[10px] uppercase px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                          Editable Template
                        </span>
                      )}
                      <span
                        className={`font-tech text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border ${
                          ev.status === "upcoming"
                            ? "bg-[#F15A24]/15 text-[#F15A24] border-[#F15A24]/40"
                            : "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                        }`}
                      >
                        {ev.status === "upcoming"
                          ? "Upcoming · Reg Open"
                          : ev.status === "completed"
                          ? "Completed"
                          : "Closed"}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#F4F1EC] group-hover:text-[#F15A24] transition-colors">
                    {ev.title}
                  </h3>
                  <p className="text-sm text-[#F4F1EC]/75 mt-1">{ev.tagline}</p>
                  <p className="text-sm text-[#92949A] mt-4 leading-relaxed">
                    {ev.summary}
                  </p>

                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#92949A]">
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
                      {ev.registrationOpen ? "Register" : "Details"}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TECHNICAL DOMAINS (Bento Grid) */}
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
                Student-driven learning tracks within CSA for workshops,
                projects, and peer study groups (distinct from official
                academic departments).
              </p>
            </div>
            <Link
              href="/domains"
              className="text-xs font-tech uppercase tracking-wider text-[#F15A24] hover:underline"
            >
              Deep Dive Domains →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DOMAINS_BENTO.map((dom, idx) => (
              <Reveal key={dom.title} delay={idx * 0.05} className={dom.span}>
                <Link
                  href="/domains"
                  className="hud-corners block h-full rounded-2xl glass-panel p-6 sm:p-7 hover:border-[#F15A24]/55 transition-all group"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="p-2.5 rounded-xl bg-[#090909] border border-white/10">
                      {dom.icon}
                    </span>
                    <span className="font-tech text-[10px] tracking-[0.2em] text-[#92949A]">
                      {dom.code}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F1EC] group-hover:text-[#F15A24] transition-colors">
                    {dom.title}
                  </h3>
                  <p className="text-sm text-[#92949A] mt-2 leading-relaxed">
                    {dom.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {dom.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-tech text-[10px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#F4F1EC]/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. STUDENT PROJECTS */}
      <section className="py-20 sm:py-28 bg-[#17191D]/60 border-y border-white/10">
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
              Browse Portfolio →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((proj, idx) => (
              <Reveal key={proj.id} delay={idx * 0.06}>
                <div className="h-full rounded-2xl bg-[#090909] border border-white/10 p-6 flex flex-col justify-between hover:border-[#F15A24]/50 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#F15A24]">
                        {proj.domain}
                      </span>
                      {proj.isPlaceholder && (
                        <span className="font-tech text-[10px] px-2 py-0.5 rounded bg-white/5 text-[#92949A]">
                          Template
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#F4F1EC]">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-[#92949A] leading-relaxed">
                      {proj.summary}
                    </p>
                  </div>

                  <div className="pt-5 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="font-tech text-[10px] px-2 py-0.5 rounded bg-[#17191D] border border-white/10 text-[#F4F1EC]/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                      <span className="text-[#92949A] truncate">
                        {proj.contributors.join(", ")}
                      </span>
                      <Link
                        href="/projects"
                        className="text-[#F15A24] font-semibold inline-flex items-center gap-1 shrink-0"
                      >
                        Inspect <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TEAM PREVIEW */}
      <section className="editorial-light py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/5 px-3.5 py-1 font-tech text-[11px] uppercase tracking-[0.2em]">
                08 / People Behind CSA
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold mt-3 text-[#090909]">
                Faculty &amp; Core Committee{" "}
                <span className="font-editorial italic font-normal text-[#F15A24]">
                  2025–26.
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {previewTeam.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.05}>
                <div className="rounded-2xl bg-white border border-black/10 p-6 shadow-sm hover:shadow-lg hover:border-[#F15A24]/60 transition-all h-full flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-11 h-11 rounded-full bg-[#090909] text-[#F15A24] font-display font-bold text-sm flex items-center justify-center shrink-0">
                        {member.name
                          .split(" ")
                          .filter((p) => !p.includes("*"))
                          .slice(0, 2)
                          .map((p) => p[0])
                          .join("")}
                      </div>
                      <span className="font-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F15A24]/10 text-[#c94112] font-semibold">
                        {member.role}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#090909]">
                        {member.name}
                      </h3>
                      <p className="text-xs text-[#090909]/60 font-medium">
                        {member.designation}
                      </p>
                    </div>
                    <p className="text-sm text-[#090909]/75 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. ACHIEVEMENTS & KINETIC MARQUEE */}
      <section className="py-20 sm:py-24 bg-[#090909] border-t border-white/10 overflow-hidden">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.achievements.slice(0, 4).map((ach, idx) => (
              <Reveal key={ach.id} delay={idx * 0.05}>
                <div className="rounded-2xl bg-[#17191D] border border-white/10 p-6 h-full flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-tech uppercase">
                      <span className="text-[#F15A24]">{ach.year}</span>
                      <span
                        className={
                          ach.verified ? "text-emerald-400" : "text-[#92949A]"
                        }
                      >
                        {ach.verified ? "Verified" : "Milestone"}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#F4F1EC]">
                      {ach.title}
                    </h3>
                    <p className="text-xs text-[#92949A] leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                  {ach.metric && (
                    <p className="font-tech text-[11px] text-[#F4F1EC]/80 pt-4 mt-4 border-t border-white/10">
                      {ach.metric}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* CESAC-inspired Dual Kinetic Rails */}
        <div className="mt-14 space-y-3 border-y border-white/10 py-5 bg-[#111317]">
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
                  {data.team
                    .filter((tm) => !tm.isPlaceholder)
                    .map((tm) => (
                      <span
                        key={`${loopIdx}-${tm.id}`}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090909] px-4 py-1.5 text-xs text-[#92949A]"
                      >
                        <span className="text-[#F4F1EC] font-medium">
                          {tm.name}
                        </span>
                        <span className="text-[#F15A24] font-tech text-[10px]">
                          {tm.role}
                        </span>
                      </span>
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. GALLERY PREVIEW */}
      <section className="py-20 sm:py-28 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                10 / Visual Archive
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-[#F4F1EC]">
                Moments from the floor.
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-xs font-tech uppercase tracking-wider text-[#F15A24] hover:underline"
            >
              Open Full Gallery →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {previewGallery.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative w-full text-left rounded-2xl overflow-hidden bg-[#17191D] border border-white/10 hover:border-[#F15A24]/60 transition-all aspect-[4/3]"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-contain p-6 bg-[#090909] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent p-4 flex flex-col justify-end">
                    <span className="font-tech text-[10px] uppercase tracking-wider text-[#F15A24]">
                      {item.album} · {item.date}
                    </span>
                    <p className="font-display text-sm font-bold text-[#F4F1EC] mt-0.5">
                      {item.title}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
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
                    className="rounded-full glass-panel border border-white/15 hover:border-white/40 text-[#F4F1EC] font-semibold text-sm px-5 py-3.5"
                  >
                    <span>Contact Team</span>
                  </MagneticLink>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="hidden lg:block absolute -right-10 -bottom-10 opacity-10 pointer-events-none"
              >
                <CSALogoMark size={240} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox Modal for Gallery Preview */}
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
            <div className="rounded-2xl bg-[#090909] border border-white/10 p-4 flex items-center justify-center">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="max-h-[55vh] object-contain rounded-lg"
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
