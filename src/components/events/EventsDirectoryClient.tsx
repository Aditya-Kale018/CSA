"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Calendar,
  MapPin,
  Users,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import type { EventItem, EventStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_TABS: Array<{ value: "all" | EventStatus; label: string }> = [
  { value: "all", label: "All Events" },
  { value: "upcoming", label: "Upcoming" },
  { value: "completed", label: "Completed" },
  { value: "closed", label: "Series" },
];

export function EventsDirectoryClient({
  events,
  registrationCounts,
}: {
  events: EventItem[];
  registrationCounts: Record<string, number>;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | EventStatus>("all");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(events.map((e) => e.category)));
    return ["All", ...unique];
  }, [events]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((ev) => {
      if (statusFilter !== "all" && ev.status !== statusFilter) return false;
      if (categoryFilter !== "All" && ev.category !== categoryFilter)
        return false;
      if (!q) return true;
      return (
        ev.title.toLowerCase().includes(q) ||
        ev.tagline.toLowerCase().includes(q) ||
        ev.summary.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q)
      );
    });
  }, [events, query, statusFilter, categoryFilter]);

  const featured = events.filter((e) => e.featured && e.status === "upcoming");

  return (
    <div className="space-y-12">
      {/* Open Registrations Spotlight (Single-Layer Editorial Cards, No Double-Nesting) */}
      {featured.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-tech uppercase tracking-[0.2em] text-[#F15A24]">
            <Sparkles className="w-4 h-4" />
            Open for Registration
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featured.map((ev) => (
              <Link
                key={ev.id}
                href={`/events/${ev.slug}`}
                className="group rounded-3xl overflow-hidden bg-[#14161A] border border-[#F15A24]/35 hover:border-[#F15A24] transition-all flex flex-col"
              >
                <div className="aspect-[3/2] bg-[#090909] overflow-hidden border-b border-white/10">
                  <img
                    src={ev.posterUrl}
                    alt={ev.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="font-tech text-[10px] uppercase tracking-wider text-[#F15A24]">
                      {ev.category} · {ev.date}
                    </span>
                    <h2 className="font-display text-2xl font-bold text-[#F4F1EC] group-hover:text-[#F15A24] transition-colors">
                      {ev.title}
                    </h2>
                    <p className="text-sm text-[#92949A] leading-relaxed">
                      {ev.tagline}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-3 border-t border-white/10">
                    <span className="text-[#92949A]">
                      {registrationCounts[ev.id] || 0} registered · {ev.venue}
                    </span>
                    <span className="text-[#F15A24] font-semibold inline-flex items-center gap-1 shrink-0">
                      Register Now <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Search & Filter Controls */}
      <div className="space-y-4 pt-2 border-t border-white/10">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#92949A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events, hackathons, speaker sessions..."
              className="w-full rounded-xl bg-[#14161A] border border-white/10 pl-10 pr-4 py-2.5 text-sm text-[#F4F1EC] placeholder:text-[#92949A] focus:border-[#F15A24] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setStatusFilter(tab.value)}
                className={cn(
                  "px-3.5 py-2 rounded-full text-xs font-medium transition-colors border",
                  statusFilter === tab.value
                    ? "bg-[#F15A24] text-[#090909] border-[#F15A24] font-semibold"
                    : "bg-[#14161A] text-[#92949A] border-white/10 hover:text-[#F4F1EC]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-tech text-[10px] uppercase tracking-wider text-[#92949A] mr-1">
            Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={cn(
                "px-3 py-1 rounded-full text-xs transition-colors border",
                categoryFilter === cat
                  ? "bg-white/15 text-[#F4F1EC] border-white/30"
                  : "bg-transparent text-[#92949A] border-white/10 hover:text-[#F4F1EC]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Index */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-[#14161A] border border-white/10 p-12 text-center space-y-2">
          <p className="font-display text-lg font-bold text-[#F4F1EC]">
            No matching events found
          </p>
          <p className="text-sm text-[#92949A]">
            Try clearing your search query or switching status tabs.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-white/10 border-y border-white/10">
          {filtered.map((ev) => (
            <Link
              key={ev.id}
              href={`/events/${ev.slug}`}
              className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center hover:bg-white/[0.02] px-2 transition-colors"
            >
              <div className="md:col-span-3">
                <img
                  src={ev.posterUrl}
                  alt={ev.title}
                  className="w-full aspect-[16/10] object-cover rounded-2xl border border-white/10 group-hover:border-[#F15A24]/50 transition-colors"
                />
              </div>

              <div className="md:col-span-6 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#F15A24]">
                    {ev.category}
                  </span>
                  <span
                    className={cn(
                      "font-tech text-[10px] uppercase px-2.5 py-0.5 rounded-full border",
                      ev.status === "upcoming" &&
                        "bg-[#F15A24]/15 text-[#F15A24] border-[#F15A24]/40",
                      ev.status === "completed" &&
                        "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
                      ev.status === "closed" &&
                        "bg-white/5 text-[#92949A] border-white/15"
                    )}
                  >
                    {ev.status === "upcoming"
                      ? ev.registrationOpen
                        ? "Upcoming · Open"
                        : "Upcoming"
                      : ev.status === "completed"
                      ? "Completed"
                      : "Ongoing Series"}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F4F1EC] group-hover:text-[#F15A24] transition-colors">
                  {ev.title}
                </h3>
                <p className="text-sm text-[#92949A] leading-relaxed">
                  {ev.summary}
                </p>
              </div>

              <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-3 text-xs text-[#92949A]">
                <div className="space-y-1 md:text-right">
                  <p className="inline-flex md:justify-end items-center gap-1.5 text-[#F4F1EC]">
                    <Calendar className="w-3.5 h-3.5 text-[#F15A24]" />
                    {ev.date}
                  </p>
                  <p className="flex md:justify-end items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#F15A24]" />
                    {ev.venue}
                  </p>
                  <p className="flex md:justify-end items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#F15A24]" />
                    {ev.teamSizeMax === 1
                      ? "Individual"
                      : `${ev.teamSizeMin}–${ev.teamSizeMax} per team`}
                  </p>
                </div>
                <span className="font-semibold text-[#F15A24] inline-flex items-center gap-1">
                  {ev.registrationOpen ? "Register" : "View Details"}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
