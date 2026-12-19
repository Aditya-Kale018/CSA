import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsClient } from "@/components/projects/ProjectsClient";
import { getCachedDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Student project portfolio, problem statements, technology stacks, and open-source repositories built by CSA VIT Pune members.",
};

export default async function ProjectsPage() {
  const { db } = await getCachedDatabase();

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Student Engineering Portfolio"
        title="Concepts shipped"
        accentWord="into code."
        description="A showcase of student-built platforms, applied ML pipelines, defensive security labs, and open-source developer tools."
        breadcrumbs={[{ label: "Projects" }]}
      />
      <section className="py-12 sm:py-16 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <ProjectsClient projects={db.projects} />
        </div>
      </section>
    </div>
  );
}
