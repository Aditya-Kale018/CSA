import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ResourcesClient } from "@/components/resources/ResourcesClient";
import { getCachedDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Tutorials, presentations, documentation, developer tools, and workshop materials curated by CSA VIT Pune.",
};

export default async function ResourcesPage() {
  const { db } = await getCachedDatabase();

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Knowledge Base"
        title="Tutorials, decks &"
        accentWord="developer tools."
        description="Curated learning material, Beyond The Cutoff episodes, and workshop references maintained by CSA domain leads."
        breadcrumbs={[{ label: "Resources" }]}
      />
      <section className="py-12 sm:py-16 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <ResourcesClient resources={db.resources} />
        </div>
      </section>
    </div>
  );
}
