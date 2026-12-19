import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { getCachedDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Event albums, visual archive, and media highlights from CSA VIT Pune.",
};

export default async function GalleryPage() {
  const { db } = await getCachedDatabase();

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Media Archive"
        title="Key visuals &"
        accentWord="highlights."
        description="Curated event artwork and album highlights from CSA VIT Pune programs with keyboard-navigable lightbox viewing."
        breadcrumbs={[{ label: "Gallery" }]}
      />
      <section className="py-12 sm:py-16 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <GalleryClient items={db.gallery} />
        </div>
      </section>
    </div>
  );
}
