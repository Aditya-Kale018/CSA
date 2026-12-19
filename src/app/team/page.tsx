import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { TeamDirectoryClient } from "@/components/team/TeamDirectoryClient";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { readDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Faculty leadership and Core Committee 2025–26 of the Computer Student Association at VIT Pune.",
};

async function TeamLoader() {
  const { db } = await readDatabase();
  return <TeamDirectoryClient team={db.team} />;
}

export default function TeamPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Leadership & Committee"
        title="The people steering"
        accentWord="CSA VIT Pune."
        description="Faculty advisors and Core Committee 2025–26 officers steering CSA VIT Pune."
        breadcrumbs={[{ label: "Team" }]}
      />
      <section className="py-14 sm:py-20 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
              </div>
            }
          >
            <TeamLoader />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
