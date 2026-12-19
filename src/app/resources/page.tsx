import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ResourcesClient } from "@/components/resources/ResourcesClient";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { readDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Tutorials, presentations, documentation, developer tools, and workshop materials curated by CSA VIT Pune.",
};

async function ResourcesLoader() {
  const { db } = await readDatabase();
  return <ResourcesClient resources={db.resources} />;
}

export default function ResourcesPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Knowledge Base"
        title="Tutorials, decks &"
        accentWord="developer tools."
        description="Curated learning material, Beyond The Cutoff episodes, and workshop resources maintained by CSA domain leads."
        breadcrumbs={[{ label: "Resources" }]}
      />
      <section className="py-14 sm:py-20 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
              </div>
            }
          >
            <ResourcesLoader />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
