import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Trophy,
  CheckCircle2,
  ShieldAlert,
  HelpCircle,
} from "lucide-react";
import { getCachedDatabase } from "@/lib/store";
import { PageHeader } from "@/components/ui/PageHeader";
import { EventRegistrationForm } from "@/components/events/EventRegistrationForm";

export async function generateStaticParams() {
  const { db } = await getCachedDatabase();
  return db.events.map((ev) => ({ slug: ev.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { db } = await getCachedDatabase();
  const ev = db.events.find((e) => e.slug === slug);
  if (!ev) return { title: "Event Not Found" };
  return {
    title: ev.title,
    description: ev.summary,
  };
}

async function EventDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { db } = await getCachedDatabase();
  const ev = db.events.find((e) => e.slug === slug);
  if (!ev) notFound();

  const regCount = db.registrations.filter(
    (r) => r.eventId === ev.id && r.status !== "cancelled"
  ).length;

  const albumItems = ev.galleryAlbum
    ? db.gallery.filter((g) => g.album === ev.galleryAlbum)
    : [];

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow={`${ev.category} · ${ev.status.toUpperCase()}`}
        title={ev.title}
        description={ev.tagline}
        breadcrumbs={[
          { label: "Events", href: "/events" },
          { label: ev.title },
        ]}
        rightSlot={
          <div className="border-l-2 border-[#F15A24] pl-4 py-1 space-y-0.5 text-xs">
            <p className="font-tech uppercase tracking-wider text-[#92949A]">
              Entry Status
            </p>
            <p className="font-display text-base font-bold text-[#F15A24]">
              {ev.registrationOpen
                ? `Open · ${regCount} Registered`
                : ev.status === "completed"
                ? "Completed Archive"
                : "Published Series"}
            </p>
          </div>
        }
      />

      <section className="py-12 sm:py-16 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Flagship Micro-Page Content */}
          <div className="lg:col-span-7 space-y-10">
            {/* Editorial Key Visual Poster */}
            <div className="rounded-3xl overflow-hidden border border-white/15 bg-[#111317]">
              <img
                src={ev.posterUrl}
                alt={`${ev.title} key visual`}
                className="w-full aspect-[3/2] object-cover"
              />
            </div>

            {/* Clean Architectural Metadata Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-white/12">
              <div>
                <p className="font-tech text-[10px] uppercase text-[#92949A] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#F15A24]" /> Date
                </p>
                <p className="text-xs font-semibold text-[#F4F1EC] mt-1">
                  {ev.date}
                </p>
              </div>
              <div>
                <p className="font-tech text-[10px] uppercase text-[#92949A] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#F15A24]" /> Time
                </p>
                <p className="text-xs font-semibold text-[#F4F1EC] mt-1">
                  {ev.time}
                </p>
              </div>
              <div>
                <p className="font-tech text-[10px] uppercase text-[#92949A] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F15A24]" /> Venue
                </p>
                <p className="text-xs font-semibold text-[#F4F1EC] mt-1">
                  {ev.venue}
                </p>
              </div>
              <div>
                <p className="font-tech text-[10px] uppercase text-[#92949A] flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#F15A24]" /> Format
                </p>
                <p className="text-xs font-semibold text-[#F4F1EC] mt-1">
                  {ev.teamSizeMax === 1
                    ? "Individual"
                    : `${ev.teamSizeMin}–${ev.teamSizeMax} per team`}
                </p>
              </div>
            </div>

            {/* Overview */}
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#F4F1EC]">
                Overview
              </h2>
              <p className="text-sm sm:text-base text-[#A8AAB2] leading-relaxed">
                {ev.description}
              </p>
            </div>

            {/* Vertical Timeline Schedule */}
            {ev.schedule.length > 0 && (
              <div className="space-y-5">
                <h2 className="font-display text-2xl font-bold text-[#F4F1EC]">
                  Schedule &amp; Chapters
                </h2>
                <div className="border-l border-white/15 ml-2 pl-6 space-y-6">
                  {ev.schedule.map((slot, idx) => (
                    <div key={idx} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#F15A24] ring-4 ring-[#090909]"
                      />
                      <span className="font-tech text-xs text-[#F15A24]">
                        {slot.time}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#F4F1EC] mt-0.5">
                        {slot.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#92949A] mt-0.5 leading-relaxed">
                        {slot.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Eligibility & Rules */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-white/10">
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#F4F1EC] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F15A24]" />
                  Eligibility
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#92949A] leading-relaxed">
                  {ev.eligibility.map((item, i) => (
                    <li key={i}>— {item}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#F4F1EC] flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F15A24]" />
                  Rules &amp; Integrity
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#92949A] leading-relaxed">
                  {ev.rules.map((item, i) => (
                    <li key={i}>— {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Results */}
            {ev.results.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-white/10">
                <h2 className="font-display text-2xl font-bold text-[#F4F1EC] flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[#F15A24]" />
                  Event Record
                </h2>
                <div className="space-y-3">
                  {ev.results.map((res, i) => (
                    <div
                      key={i}
                      className="rounded-2xl bg-[#14161A] border border-[#F15A24]/35 p-5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <span className="font-tech text-[10px] uppercase text-[#F15A24]">
                          {res.position}
                        </span>
                        <p className="font-display text-lg font-bold text-[#F4F1EC]">
                          {res.winner}
                        </p>
                      </div>
                      <span className="text-xs text-[#92949A]">
                        {res.projectOrScore}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {ev.faqs.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-white/10">
                <h2 className="font-display text-2xl font-bold text-[#F4F1EC] flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#F15A24]" />
                  Event FAQs
                </h2>
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {ev.faqs.map((faq, idx) => (
                    <div key={idx} className="py-4 space-y-1.5">
                      <p className="font-display font-semibold text-sm text-[#F4F1EC]">
                        {faq.question}
                      </p>
                      <p className="text-xs sm:text-sm text-[#92949A] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Album */}
            {albumItems.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl font-bold text-[#F4F1EC]">
                    Visuals &amp; Archive
                  </h2>
                  <Link
                    href="/gallery"
                    className="text-xs font-tech text-[#F15A24] hover:underline"
                  >
                    Full Gallery →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {albumItems.map((g) => (
                    <div
                      key={g.id}
                      className="rounded-2xl bg-[#14161A] border border-white/10 overflow-hidden"
                    >
                      <img
                        src={g.imageUrl}
                        alt={g.title}
                        className="w-full aspect-[16/10] object-cover"
                      />
                      <p className="p-3.5 text-xs text-[#92949A]">
                        {g.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Registration Sidebar */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-2xl bg-[#14161A] border border-white/10 p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-tech text-[10px] uppercase tracking-wider text-[#F15A24]">
                  Fee / Entry
                </p>
                <p className="text-sm font-semibold text-[#F4F1EC] mt-0.5">
                  {ev.fee}
                </p>
              </div>
              <span className="font-tech text-[10px] uppercase px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#92949A]">
                {ev.category}
              </span>
            </div>

            <EventRegistrationForm event={ev} />
          </div>
        </div>
      </section>
    </div>
  );
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
          <div className="h-96 rounded-3xl bg-white/5 animate-pulse" />
        </div>
      }
    >
      <EventDetailLoader params={params} />
    </Suspense>
  );
}
