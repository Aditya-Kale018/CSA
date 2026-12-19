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
import { readDatabase } from "@/lib/store";
import { PageHeader } from "@/components/ui/PageHeader";
import { EventRegistrationForm } from "@/components/events/EventRegistrationForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { db } = await readDatabase();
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
  const { db } = await readDatabase();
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
          <div className="rounded-2xl glass-panel border border-white/15 px-5 py-4 space-y-1 text-xs">
            <p className="font-tech uppercase tracking-wider text-[#92949A]">
              Status
            </p>
            <p className="font-display text-base font-bold text-[#F15A24]">
              {ev.registrationOpen
                ? `Open · ${regCount} Registered`
                : ev.status === "completed"
                ? "Completed Archive"
                : "Closed"}
            </p>
          </div>
        }
      />

      <section className="py-14 sm:py-20 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-10">
            {/* Quick Metadata Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-[#17191D] border border-white/10 p-4">
                <Calendar className="w-4 h-4 text-[#F15A24] mb-2" />
                <p className="font-tech text-[10px] uppercase text-[#92949A]">
                  Date
                </p>
                <p className="text-xs font-semibold text-[#F4F1EC] mt-0.5">
                  {ev.date}
                </p>
              </div>
              <div className="rounded-2xl bg-[#17191D] border border-white/10 p-4">
                <Clock className="w-4 h-4 text-[#F15A24] mb-2" />
                <p className="font-tech text-[10px] uppercase text-[#92949A]">
                  Time
                </p>
                <p className="text-xs font-semibold text-[#F4F1EC] mt-0.5">
                  {ev.time}
                </p>
              </div>
              <div className="rounded-2xl bg-[#17191D] border border-white/10 p-4">
                <MapPin className="w-4 h-4 text-[#F15A24] mb-2" />
                <p className="font-tech text-[10px] uppercase text-[#92949A]">
                  Venue
                </p>
                <p className="text-xs font-semibold text-[#F4F1EC] mt-0.5">
                  {ev.venue}
                </p>
              </div>
              <div className="rounded-2xl bg-[#17191D] border border-white/10 p-4">
                <Users className="w-4 h-4 text-[#F15A24] mb-2" />
                <p className="font-tech text-[10px] uppercase text-[#92949A]">
                  Format
                </p>
                <p className="text-xs font-semibold text-[#F4F1EC] mt-0.5">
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
              <p className="text-sm sm:text-base text-[#92949A] leading-relaxed">
                {ev.description}
              </p>
            </div>

            {/* Schedule */}
            {ev.schedule.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#F4F1EC]">
                  Schedule &amp; Format
                </h2>
                <div className="space-y-3">
                  {ev.schedule.map((slot, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-[#17191D] border border-white/10 p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6"
                    >
                      <span className="font-tech text-xs text-[#F15A24] shrink-0 sm:w-36">
                        {slot.time}
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-[#F4F1EC]">
                          {slot.title}
                        </h3>
                        <p className="text-xs text-[#92949A] mt-0.5">
                          {slot.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Eligibility & Rules */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#17191D] border border-white/10 p-6 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#F4F1EC] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F15A24]" />
                  Eligibility
                </h3>
                <ul className="space-y-2 text-xs text-[#92949A] leading-relaxed">
                  {ev.eligibility.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-[#17191D] border border-white/10 p-6 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#F4F1EC] flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F15A24]" />
                  Rules &amp; Integrity
                </h3>
                <ul className="space-y-2 text-xs text-[#92949A] leading-relaxed">
                  {ev.rules.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Results (if published) */}
            {ev.results.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#F4F1EC] flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[#F15A24]" />
                  Published Results
                </h2>
                <div className="space-y-3">
                  {ev.results.map((res, i) => (
                    <div
                      key={i}
                      className="rounded-2xl bg-[#17191D] border border-[#F15A24]/30 p-5 flex flex-wrap items-center justify-between gap-3"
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
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#F4F1EC] flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#F15A24]" />
                  Event FAQs
                </h2>
                <div className="space-y-3">
                  {ev.faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-[#17191D] border border-white/10 p-5 space-y-1.5"
                    >
                      <p className="font-display font-semibold text-sm text-[#F4F1EC]">
                        {faq.question}
                      </p>
                      <p className="text-xs text-[#92949A] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Album Preview */}
            {albumItems.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl font-bold text-[#F4F1EC]">
                    Event Gallery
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
                      className="rounded-2xl bg-[#17191D] border border-white/10 overflow-hidden"
                    >
                      <img
                        src={g.imageUrl}
                        alt={g.title}
                        className="w-full h-44 object-contain bg-[#090909] p-4"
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
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="rounded-2xl bg-[#111317] border border-white/10 p-4 flex items-center gap-4">
              <img
                src={ev.posterUrl || "/images/csa-logo-original.jpg"}
                alt={`${ev.title} poster`}
                className="w-16 h-16 rounded-xl object-contain bg-black p-1.5 border border-white/10 shrink-0"
              />
              <div className="min-w-0">
                <p className="font-tech text-[10px] uppercase tracking-wider text-[#F15A24]">
                  Fee / Entry
                </p>
                <p className="text-sm font-semibold text-[#F4F1EC] leading-snug">
                  {ev.fee}
                </p>
              </div>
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
        <div className="max-w-7xl mx-auto px-6 pt-36 pb-24">
          <div className="h-96 rounded-3xl bg-white/5 animate-pulse" />
        </div>
      }
    >
      <EventDetailLoader params={params} />
    </Suspense>
  );
}
