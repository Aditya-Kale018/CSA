import { Suspense } from "react";
import { readDatabase } from "@/lib/store";
import { HomeExperience } from "@/components/home/HomeExperience";
import { CardSkeleton } from "@/components/ui/Skeleton";

async function HomeContent() {
  const { db } = await readDatabase();
  return <HomeExperience data={db} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
