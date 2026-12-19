import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { EventsDirectoryClient } from "@/components/events/EventsDirectoryClient";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { readDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Explore CSA VIT Pune hackathons, coding competitions like CodeVerse'26, Cyber Shield speaker sessions, and workshops.",
};

async function EventsLoader() {
  const { db } = await readDatabase();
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
    <EventsDirectoryClient
      events={db.events}
      registrationCounts={registrationCounts}
    />
  );
}

export default function EventsPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Events & Competitions"
        title="Where concepts"
        accentWord="face the clock."
        description="Verified CSA programs including CodeVerse'26, Cyber Shield, and Beyond The Cutoff alongside upcoming editable event templates with live registration."
        breadcrumbs={[{ label: "Events" }]}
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
            <EventsLoader />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
