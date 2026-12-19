import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { EventsDirectoryClient } from "@/components/events/EventsDirectoryClient";
import { getCachedDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Explore CSA VIT Pune hackathons, coding competitions like CodeVerse'26, Cyber Shield speaker sessions, and workshops.",
};

export default async function EventsPage() {
  const { db } = await getCachedDatabase();
  const registrationCounts = db.registrations.reduce<Record<string, number>>(
    (acc, r) => {
      if (r.status !== "cancelled") {
        acc[r.eventId] = (acc[r.eventId] || 0) + 1;
      }
      return acc;
    },
    {}
  );

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Events & Programs"
        title="Where concepts"
        accentWord="face the clock."
        description="Flagship coding championships, hands-on engineering labs, security speaker clinics, and senior mentorship series at VIT Pune."
        breadcrumbs={[{ label: "Events" }]}
      />
      <section className="py-12 sm:py-16 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <EventsDirectoryClient
            events={db.events}
            registrationCounts={registrationCounts}
          />
        </div>
      </section>
    </div>
  );
}
