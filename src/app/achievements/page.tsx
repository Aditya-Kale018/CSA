import type { Metadata } from "next";
import { Suspense } from "react";
import { Award, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { readDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Verified milestones, flagship events, and recognitions of the Computer Student Association at VIT Pune.",
};

async function AchievementsContent() {
  const { db } = await readDatabase();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {db.achievements.map((ach) => (
        <div
          key={ach.id}
          className="rounded-3xl bg-[#17191D] border border-white/10 p-7 flex flex-col justify-between space-y-5"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="font-tech text-xs uppercase tracking-wider text-[#F15A24]">
                {ach.category} · {ach.year}
              </span>
              {ach.verified && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-tech uppercase px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified
                </span>
              )}
            </div>
            <h2 className="font-display text-2xl font-bold text-[#F4F1EC]">
              {ach.title}
            </h2>
            <p className="text-sm text-[#92949A] leading-relaxed">
              {ach.description}
            </p>
          </div>
          {ach.metric && (
            <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-tech text-[#F4F1EC]">
              <Award className="w-4 h-4 text-[#F15A24]" />
              <span>{ach.metric}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function AchievementsPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Milestones & Recognition"
        title="Verified impact,"
        accentWord="transparently logged."
        description="Official CSA events, community initiatives, and recognition records. Unverified award slots are clearly marked for committee updates via the Admin Dashboard."
        breadcrumbs={[{ label: "Achievements" }]}
      />
      <section className="py-16 sm:py-24 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Suspense
            fallback={
              <div className="h-64 rounded-3xl bg-white/5 animate-pulse" />
            }
          >
            <AchievementsContent />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
