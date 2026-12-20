import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { TeamDirectoryClient } from "@/components/team/TeamDirectoryClient";
import { ManagementSecretariesSection } from "@/components/team/ManagementSecretariesSection";
import { getCachedDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Faculty leadership and Core Committee 2026–27 of the Computer Student Association at VIT Pune.",
};

export default async function TeamPage() {
  const { db } = await getCachedDatabase();

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Leadership & Committee"
        title="The people steering"
        accentWord="CSA VIT Pune."
        description="Faculty advisors and Core Committee 2026–27 officers steering CSA VIT Pune."
        breadcrumbs={[{ label: "Team" }]}
      />
      <section className="py-12 sm:py-16 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <TeamDirectoryClient team={db.team} />
        </div>
      </section>
      <ManagementSecretariesSection
        verticals={db.secretaryVerticals}
        secretaries={db.secretaries}
      />
    </div>
  );
}
