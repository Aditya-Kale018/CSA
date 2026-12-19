import type { Metadata } from "next";
import { Suspense } from "react";
import { Building2, CheckCircle2, Compass, GraduationCap, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { MagneticLink } from "@/components/ui/MagneticButton";
import { readDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "About",
  description:
    "About the Computer Student Association (CSA) at Vishwakarma Institute of Technology, Pune — our history, vision, mission, and community philosophy.",
};

async function AboutDynamicNotices() {
  const { db } = await readDatabase();
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {db.announcements.slice(0, 3).map((item) => (
        <div
          key={item.id}
          className="rounded-2xl bg-[#17191D] border border-white/10 p-6 space-y-3"
        >
          <div className="flex items-center justify-between text-[10px] font-tech uppercase tracking-wider">
            <span className="text-[#F15A24]">{item.category}</span>
            <span className="text-[#92949A]">{item.date}</span>
          </div>
          <h3 className="font-display text-lg font-bold text-[#F4F1EC]">
            {item.title}
          </h3>
          <p className="text-sm text-[#92949A] leading-relaxed">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="About The Association"
        title="Built for curiosity,"
        accentWord="craft & community."
        description="The Computer Student Association (CSA) is a student-driven technical organization at Vishwakarma Institute of Technology (VIT), Pune dedicated to turning concepts into real engineering capability."
        breadcrumbs={[{ label: "About" }]}
      />

      {/* History & VIT Pune Affiliation (Warm Editorial Band) */}
      <section className="editorial-light py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24] font-semibold">
              Origin &amp; Context
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#090909]">
              From classroom theory to shipped code.
            </h2>
            <p className="text-base text-[#090909]/80 leading-relaxed">
              Operating within the Computer Engineering ecosystem at VIT Pune,
              CSA exists to close the gap between university coursework and the
              engineering craft required in industry and research. Through
              coding contests like <strong>CodeVerse&apos;26</strong>, security
              clinics like <strong>Cyber Shield</strong>, and alumni spotlight
              episodes in <strong>Beyond The Cutoff: Success Speaks</strong>,
              CSA creates practical touchpoints for students across academic
              years.
            </p>
            <p className="text-base text-[#090909]/80 leading-relaxed">
              Note on historical archive: Detailed founding-year chronology and
              past tenure logs are maintained by the CSA Secretariat and can be
              updated directly in the Admin Dashboard as official records are
              digitized.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-[#090909] text-[#F4F1EC] p-7 border border-black/15 space-y-5">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-5 h-5 text-[#F15A24]" />
                <span className="font-tech text-xs uppercase tracking-wider text-[#F4F1EC]">
                  VIT Pune Affiliation
                </span>
              </div>
              <div className="space-y-3 text-sm text-[#92949A]">
                <p>
                  <strong className="text-[#F4F1EC]">Institution:</strong>{" "}
                  Vishwakarma Institute of Technology, Pune (Autonomous)
                </p>
                <p>
                  <strong className="text-[#F4F1EC]">Department:</strong>{" "}
                  Computer Engineering (HOD: Prof. Dr. Sandip Shinde)
                </p>
                <p>
                  <strong className="text-[#F4F1EC]">Faculty Mentor:</strong>{" "}
                  Dr. Shailaja Uke
                </p>
                <p>
                  <strong className="text-[#F4F1EC]">Campus:</strong> 666, Upper
                  Indiranagar, Bibwewadi, Pune 411037
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Objectives */}
      <section className="py-16 sm:py-24 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-[#17191D] border border-white/10 p-7 space-y-4">
            <Sparkles className="w-6 h-6 text-[#F15A24]" />
            <h3 className="font-display text-2xl font-bold text-[#F4F1EC]">
              Vision
            </h3>
            <ul className="space-y-2.5 text-sm text-[#92949A]">
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F15A24] shrink-0 mt-0.5" />
                Foster innovation and creativity across student initiatives.
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F15A24] shrink-0 mt-0.5" />
                Build a supportive, collaborative engineering community.
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F15A24] shrink-0 mt-0.5" />
                Encourage technical excellence and future-ready thinking.
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-[#17191D] border border-white/10 p-7 space-y-4">
            <Compass className="w-6 h-6 text-[#F15A24]" />
            <h3 className="font-display text-2xl font-bold text-[#F4F1EC]">
              Mission &amp; Aim
            </h3>
            <ul className="space-y-2.5 text-sm text-[#92949A]">
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F15A24] shrink-0 mt-0.5" />
                Connect students with real industry and alumni opportunities.
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F15A24] shrink-0 mt-0.5" />
                Promote peer-to-peer learning through workshops &amp; talks.
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F15A24] shrink-0 mt-0.5" />
                Turn conceptual ideas into measurable real-world impact.
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-[#17191D] border border-white/10 p-7 space-y-4">
            <Building2 className="w-6 h-6 text-[#F15A24]" />
            <h3 className="font-display text-2xl font-bold text-[#F4F1EC]">
              Community Philosophy
            </h3>
            <p className="text-sm text-[#92949A] leading-relaxed">
              We value substance over noise: clean code over hype, open
              mentorship over gatekeeping, and verifiable learning outcomes over
              vanity participation. Every year&apos;s Core Committee builds
              institutional memory for the next cohort.
            </p>
            <div className="pt-2">
              <MagneticLink
                href="/contact"
                className="rounded-full bg-[#F15A24] text-[#090909] font-semibold text-xs px-4 py-2"
              >
                Connect With Us →
              </MagneticLink>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Official Notices */}
      <section className="py-16 sm:py-20 bg-[#111317] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div>
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
              Announcements &amp; Updates
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1 text-[#F4F1EC]">
              Latest from CSA Desk
            </h2>
          </div>
          <Suspense
            fallback={
              <div className="h-40 rounded-2xl bg-white/5 animate-pulse" />
            }
          >
            <AboutDynamicNotices />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
