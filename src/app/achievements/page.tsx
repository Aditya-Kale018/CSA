import type { Metadata } from "next";
import { Award, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCachedDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Verified milestones, flagship events, and recognitions of the Computer Student Association at VIT Pune.",
};

export default async function AchievementsPage() {
  const { db } = await getCachedDatabase();

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Milestones & Recognition"
        title="Verified impact,"
        accentWord="on record."
        description="Official CSA events, community initiatives, and recognition milestones at Vishwakarma Institute of Technology, Pune."
        breadcrumbs={[{ label: "Achievements" }]}
      />
      <section className="py-12 sm:py-20 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 divide-y divide-white/10 border-y border-white/10">
          {db.achievements.map((ach, idx) => (
            <div
              key={ach.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-tech text-xs uppercase tracking-wider text-[#F15A24]">
                    0{idx + 1} · {ach.year}
                  </span>
                  {ach.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-tech uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#92949A]">{ach.category}</p>
              </div>

              <div className="lg:col-span-5 space-y-2">
                <h2 className="font-display text-2xl font-bold text-[#F4F1EC]">
                  {ach.title}
                </h2>
                <p className="text-sm text-[#92949A] leading-relaxed">
                  {ach.description}
                </p>
              </div>

              <div className="lg:col-span-3 lg:text-right">
                {ach.metric && (
                  <span className="inline-flex items-center gap-2 font-tech text-xs text-[#F4F1EC] rounded-full bg-[#14161A] border border-white/10 px-4 py-2">
                    <Award className="w-3.5 h-3.5 text-[#F15A24]" />
                    {ach.metric}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
