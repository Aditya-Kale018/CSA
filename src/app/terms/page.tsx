import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use and Event Code of Conduct for CSA VIT Pune.",
};

export default function TermsPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Legal Documentation"
        title="Terms"
        accentWord="of Use."
        description="Guidelines governing participation in CSA VIT Pune events, community portals, and student resources."
        breadcrumbs={[{ label: "Terms of Use" }]}
      />
      <section className="py-16 sm:py-20 bg-[#090909]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8 text-sm text-[#92949A] leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#F4F1EC]">
              1. Eligibility &amp; Accurate Registration
            </h2>
            <p>
              Participants registering for campus competitions and workshops
              must provide accurate student details and abide by event-specific
              team size and eligibility criteria published on each event page.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#F4F1EC]">
              2. Academic &amp; Technical Integrity
            </h2>
            <p>
              Plagiarism, unauthorized external assistance during contests such
              as CodeVerse&apos;26, or disruptive conduct toward peers, speakers,
              or volunteers may result in disqualification.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#F4F1EC]">
              3. Content &amp; Brand Marks
            </h2>
            <p>
              The Computer Student Association (CSA) geometric emblem and event
              materials represent the student organization at Vishwakarma
              Institute of Technology, Pune. Educational resources shared on the
              platform remain the intellectual property of their respective
              authors.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
