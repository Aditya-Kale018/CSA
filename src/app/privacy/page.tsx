import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for CSA VIT Pune digital platform.",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Legal Documentation"
        title="Privacy"
        accentWord="Policy."
        description="How CSA VIT Pune collects, stores, and handles event registration and contact data."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="py-16 sm:py-20 bg-[#090909]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8 text-sm text-[#92949A] leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#F4F1EC]">
              1. Information Collected
            </h2>
            <p>
              When you register for a CSA event or send a contact inquiry, we
              collect only the details you explicitly enter (such as your name,
              email address, phone number, PRN, academic year, branch, and
              optional team details).
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#F4F1EC]">
              2. Purpose of Processing
            </h2>
            <p>
              Submitted data is used exclusively by the Computer Student
              Association (CSA), VIT Pune organizing committee for event
              coordination, attendance verification, team matching, certificate
              issuance, and responding to inquiries.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#F4F1EC]">
              3. Cookies &amp; Session Storage
            </h2>
            <p>
              Public browsing sets no third-party advertising or tracking
              cookies. An HTTP-only session cookie is set exclusively when an
              authorized committee administrator signs in to the protected
              `/admin` portal.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#F4F1EC]">
              4. Data Deletion &amp; Updates
            </h2>
            <p>
              To update or remove your registration record, reach out via the
              Contact page or directly to the CSA Core Committee at VIT Pune.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
