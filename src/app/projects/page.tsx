import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsClient } from "@/components/projects/ProjectsClient";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { readDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Student project portfolio, problem statements, technology stacks, and open-source repositories built by CSA VIT Pune members.",
};

async function ProjectsLoader() {
  const { db } = await readDatabase();
  return <ProjectsClient projects={db.projects} />;
}

export default function ProjectsPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Student Engineering Portfolio"
        title="Concepts shipped"
        accentWord="into code."
        description="A curated showcase of student-built architectures, tools, and domain prototypes. Add or update verified project repositories from the Admin Dashboard."
        breadcrumbs={[{ label: "Projects" }]}
      />
      <section className="py-14 sm:py-20 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <CardSkeleton />
                <CardSkeleton />
              </div>
            }
          >
            <ProjectsLoader />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
