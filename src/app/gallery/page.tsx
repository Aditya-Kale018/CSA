import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { readDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Event albums, visual archive, and media highlights from CSA VIT Pune.",
};

async function GalleryLoader() {
  const { db } = await readDatabase();
  return <GalleryClient items={db.gallery} />;
}

export default function GalleryPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Media Archive"
        title="Moments, sessions &"
        accentWord="highlights."
        description="Masonry gallery organized by event album with keyboard-navigable fullscreen lightbox. Upload official high-resolution event photography via the Admin Dashboard."
        breadcrumbs={[{ label: "Gallery" }]}
      />
      <section className="py-14 sm:py-20 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
              </div>
            }
          >
            <GalleryLoader />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
