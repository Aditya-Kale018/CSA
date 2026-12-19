import type { Metadata } from "next";
import { Building2, CheckCircle2, Compass, GraduationCap, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { MagneticLink } from "@/components/ui/MagneticButton";
import { getCachedDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "About",
  description:
    "About the Computer Student Association (CSA) at Vishwakarma Institute of Technology, Pune — our history, vision, mission, and community philosophy.",
};

export default async function AboutPage() {
  const { db } = await getCachedDatabase();

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="About The Association"
        title="Built for curiosity,"
        accentWord="craft & community."
        description="The Computer Student Association (CSA) is a student-driven technical organization at Vishwakarma Institute of Technology (VIT), Pune dedicated to turning concepts into real engineering capability."
        breadcrumbs={[{ label: "About" }]}
      />

      {/* History & VIT Pune Affiliation (Sculpted Warm Editorial Band) */}
      <section className="editorial-light py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#c94112] font-semibold">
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
              Every cohort builds upon institutional momentum — combining
              peer-to-peer problem solving, open engineering clinics, and
              meaningful dialogue between students, faculty, and alumni.
            </p>
          </div>

          <div className="lg:col-span-5 border-t-2 border-[#090909] pt-6 space-y-5">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-5 h-5 text-[#F15A24]" />
              <span className="font-tech text-xs uppercase tracking-wider text-[#090909] font-bold">
                VIT Pune Affiliation
              </span>
            </div>
            <dl className="divide-y divide-black/12 text-sm border-y border-black/12">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#090909]/60">Institution</dt>
                <dd className="font-semibold text-[#090909] text-right">
                  VIT Pune (Autonomous)
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#090909]/60">Department</dt>
                <dd className="font-semibold text-[#090909] text-right">
                  Computer Engineering
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#090909]/60">HOD</dt>
                <dd className="font-semibold text-[#090909] text-right">
                  Prof. Dr. Sandip Shinde
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#090909]/60">Faculty Mentor</dt>
                <dd className="font-semibold text-[#090909] text-right">
                  Dr. Shailaja Uke
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#090909]/60">Campus</dt>
                <dd className="font-semibold text-[#090909] text-right">
                  Bibwewadi, Pune 411037
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Philosophy (De-Boxed Swiss Ledger) */}
      <section className="py-16 sm:py-24 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="border-t-2 border-[#F15A24] pt-6 space-y-4">
            <Sparkles className="w-5 h-5 text-[#F15A24]" />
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

          <div className="border-t-2 border-white/20 pt-6 space-y-4">
            <Compass className="w-5 h-5 text-[#F15A24]" />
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

          <div className="border-t-2 border-white/20 pt-6 space-y-4">
            <Building2 className="w-5 h-5 text-[#F15A24]" />
            <h3 className="font-display text-2xl font-bold text-[#F4F1EC]">
              Community Philosophy
            </h3>
            <p className="text-sm text-[#92949A] leading-relaxed">
              We value substance over noise: clean code over hype, open
              mentorship over gatekeeping, and verifiable learning outcomes over
              vanity participation.
            </p>
            <div className="pt-2">
              <MagneticLink
                href="/contact"
                className="rounded-full bg-[#F15A24] text-[#090909] font-semibold text-xs px-5 py-2.5"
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {db.announcements.map((item) => (
              <div
                key={item.id}
                className="border-l-2 border-[#F15A24] pl-5 py-1 space-y-2"
              >
                <div className="flex items-center gap-3 text-[10px] font-tech uppercase tracking-wider">
                  <span className="text-[#F15A24]">{item.category}</span>
                  <span className="text-[#92949A]">· {item.date}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#F4F1EC]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#92949A] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
