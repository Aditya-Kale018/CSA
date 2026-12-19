import type { Metadata } from "next";
import Link from "next/link";
import {
  Code2,
  Cpu,
  Shield,
  Trophy,
  Layers,
  ArrowUpRight,
  Info,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Technical Domains",
  description:
    "Areas of technical exploration at CSA VIT Pune: Development, AI & ML, Cybersecurity, Competitive Programming, and Emerging Technologies.",
};

const DOMAIN_TRACKS = [
  {
    code: "01",
    title: "Development",
    subtitle: "Web, Mobile, Cloud & Distributed Systems",
    icon: <Code2 className="w-5 h-5 text-[#F15A24]" />,
    overview:
      "Designing and shipping full-stack software products with clean architecture, strong type safety, and production reliability.",
    focusAreas: [
      "Modern React / Next.js & TypeScript interfaces",
      "REST/GraphQL APIs, PostgreSQL, and caching layers",
      "Docker, CI/CD pipelines, and cloud deployment",
      "Open-source campus tools and event platforms",
    ],
    relatedProgram: "CSA Build Sprint & Dev Workshops",
  },
  {
    code: "02",
    title: "AI and Machine Learning",
    subtitle: "Applied ML, Retrieval Systems & Model Evaluation",
    icon: <Cpu className="w-5 h-5 text-[#F15A24]" />,
    overview:
      "Exploring practical machine learning pipelines, LLM application engineering, computer vision, and rigorous evaluation beyond notebooks.",
    focusAreas: [
      "Supervised learning, feature engineering & PyTorch",
      "Retrieval-Augmented Generation (RAG) & vector search",
      "Model benchmarking, latency & hallucination testing",
      "Responsible AI deployment in student projects",
    ],
    relatedProgram: "Applied Systems & AI Lab",
  },
  {
    code: "03",
    title: "Cybersecurity",
    subtitle: "Defensive Engineering, AppSec & Red Teaming",
    icon: <Shield className="w-5 h-5 text-[#F15A24]" />,
    overview:
      "Building practical security intuition across web application defense, cloud/IoT hardening, and ethical hacking methodologies.",
    focusAreas: [
      "OWASP Top 10 threat modeling and secure coding",
      "Authentication, Row Level Security & cryptographic hygiene",
      "AI, IoT & Cloud security architecture",
      "Ethical hacking & Capture-The-Flag (CTF) fundamentals",
    ],
    relatedProgram: "Cyber Shield Speaker Series",
  },
  {
    code: "04",
    title: "Competitive Programming",
    subtitle: "Algorithms, Complexity & Precision Coding",
    icon: <Trophy className="w-5 h-5 text-[#F15A24]" />,
    overview:
      "Sharpening problem-solving velocity, mathematical reasoning, and bug-free implementation under timed contest constraints.",
    focusAreas: [
      "Graphs, trees, dynamic programming & number theory",
      "Blind coding drills emphasizing mental execution tracing",
      "ICPC-style team strategy and debugging discipline",
      "Technical interview & online assessment readiness",
    ],
    relatedProgram: "CodeVerse'26 (Competitive & Blind Coding)",
  },
  {
    code: "05",
    title: "Emerging Technologies",
    subtitle: "Spatial Web, Edge Systems & Next-Gen Tooling",
    icon: <Layers className="w-5 h-5 text-[#F15A24]" />,
    overview:
      "Investigating frontier hardware-software intersections including real-time 3D graphics, IoT telemetry, and decentralized verification.",
    focusAreas: [
      "WebGL / Three.js interactive spatial interfaces",
      "Embedded / Edge IoT sensing and telemetry pipelines",
      "Developer productivity tooling & automation",
      "Interdisciplinary capstone prototyping",
    ],
    relatedProgram: "Open Exploration Track",
  },
];

export default function DomainsPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Technical Exploration Tracks"
        title="Five domains of"
        accentWord="applied craft."
        description="Areas of peer-led exploration, study clinics, and project building within CSA VIT Pune."
        breadcrumbs={[{ label: "Domains" }]}
      />

      <section className="bg-[#111317] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-[#92949A]">
          <Info className="w-4 h-4 text-[#F15A24] shrink-0 mt-0.5 sm:mt-0" />
          <p>
            <strong className="text-[#F4F1EC]">Clarification:</strong> These
            domains represent student-led technical interest tracks inside CSA
            for workshops and peer learning — they are not official academic
            departments of VIT Pune.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 divide-y divide-white/12 border-y border-white/12">
          {DOMAIN_TRACKS.map((dom) => (
            <div
              key={dom.code}
              className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="font-display text-3xl font-bold text-[#F15A24]">
                    {dom.code}
                  </span>
                  <span className="p-2 rounded-xl bg-[#14161A] border border-white/10">
                    {dom.icon}
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EC]">
                    {dom.title}
                  </h2>
                  <p className="text-xs font-tech uppercase tracking-wider text-[#F15A24] mt-1">
                    {dom.subtitle}
                  </p>
                </div>
                <p className="text-sm text-[#92949A] leading-relaxed">
                  {dom.overview}
                </p>
                <p className="text-xs text-[#F4F1EC]/75">
                  <span className="text-[#92949A]">Connected Program:</span>{" "}
                  {dom.relatedProgram}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#92949A]">
                  What students explore
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-white/10 pt-4">
                  {dom.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="text-sm text-[#F4F1EC]/90 flex items-start gap-2"
                    >
                      <span className="text-[#F15A24] font-bold">—</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F15A24] hover:underline"
                  >
                    See Related Projects <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/resources"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F1EC]/80 hover:text-[#F4F1EC]"
                  >
                    Browse Learning Material →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
