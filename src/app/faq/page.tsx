import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { FaqClient } from "@/components/faq/FaqClient";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about CSA VIT Pune membership, events, registrations, and technical tracks.",
};

export default function FaqPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Help & Documentation"
        title="Frequently asked"
        accentWord="questions."
        description="Everything you need to know about participating in CSA events, joining the team, and navigating the platform."
        breadcrumbs={[{ label: "FAQ" }]}
      />
      <section className="py-14 sm:py-20 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FaqClient />
        </div>
      </section>
    </div>
  );
}
