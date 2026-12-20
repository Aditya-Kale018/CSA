"use client";

import React, { useMemo, useState } from "react";
import { ArrowDownRight, Layers } from "lucide-react";
import { motion } from "framer-motion";
import type { ManagementSecretary, SecretaryVertical } from "@/lib/types";
import { CSALogoMark } from "@/components/brand/CSALogoMark";
import { getInitials } from "@/lib/initials";
import { cn } from "@/lib/utils";

interface ManagementSecretariesSectionProps {
  verticals: SecretaryVertical[];
  secretaries: ManagementSecretary[];
}

function SecretaryCard({
  secretary,
  verticalTitle,
  index,
  variant = "default",
  sequenceTag,
  className,
}: {
  secretary: ManagementSecretary;
  verticalTitle: string;
  index: number;
  variant?: "editorial" | "modular" | "network" | "minimal" | "default";
  sequenceTag?: string;
  className?: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.045, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group relative rounded-2xl bg-[#17191D] border border-white/10 hover:border-[#F15A24]/55 hover:-translate-y-0.5 transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between gap-4",
        variant === "modular" && "border-t-2 border-t-[#F15A24]/60",
        variant === "minimal" && "sm:p-7 border-white/12",
        className
      )}
    >
      {variant === "network" && (
        <span
          aria-hidden="true"
          className="hidden xl:block absolute -top-1.5 left-7 w-2.5 h-2.5 rounded-full bg-[#090909] border-2 border-[#F15A24]"
        />
      )}

      <div className="flex items-start justify-between gap-3">
        {secretary.photoUrl ? (
          <img
            src={secretary.photoUrl}
            alt={secretary.name}
            loading="lazy"
            className="w-12 h-12 rounded-xl object-cover border border-white/15 shrink-0"
          />
        ) : (
          <div
            aria-hidden="true"
            className="w-12 h-12 rounded-xl bg-[#090909] border border-white/15 group-hover:border-[#F15A24]/50 transition-colors flex items-center justify-center font-display font-bold text-sm text-[#F15A24] shrink-0"
          >
            {getInitials(secretary.name)}
          </div>
        )}

        <div className="flex items-center gap-2">
          {sequenceTag && (
            <span className="font-tech text-[10px] tracking-wider text-[#92949A]">
              {sequenceTag}
            </span>
          )}
          <span className="font-tech text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-[#F15A24]/12 text-[#F15A24] border border-[#F15A24]/30">
            {verticalTitle}
          </span>
        </div>
      </div>

      <div className="space-y-1">
        <h4 className="font-display text-lg sm:text-xl font-bold text-[#F4F1EC] group-hover:text-[#F15A24] transition-colors">
          {secretary.name}
        </h4>
        <p className="text-xs sm:text-sm text-[#92949A] leading-snug">
          {secretary.designation}
        </p>
      </div>
    </motion.article>
  );
}

export function ManagementSecretariesSection({
  verticals,
  secretaries,
}: ManagementSecretariesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [activeVerticalId, setActiveVerticalId] = useState<string>(
    verticals[0]?.id || ""
  );

  const sortedVerticals = useMemo(
    () =>
      [...verticals].sort((a, b) => a.displayOrder - b.displayOrder),
    [verticals]
  );

  const publishedSecretaries = useMemo(
    () =>
      secretaries
        .filter((s) => s.published !== false)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [secretaries]
  );

  const secretariesByVertical = useMemo(() => {
    const map = new Map<string, ManagementSecretary[]>();
    for (const v of sortedVerticals) {
      map.set(v.id, []);
    }
    for (const sec of publishedSecretaries) {
      const bucket = map.get(sec.verticalId);
      if (bucket) bucket.push(sec);
    }
    return map;
  }, [sortedVerticals, publishedSecretaries]);

  const visibleVerticals = useMemo(() => {
    if (activeFilter === "all") return sortedVerticals;
    return sortedVerticals.filter((v) => v.id === activeFilter);
  }, [sortedVerticals, activeFilter]);

  const jumpToVertical = (verticalId: string, slug: string) => {
    setActiveVerticalId(verticalId);
    if (activeFilter !== "all" && activeFilter !== verticalId) {
      setActiveFilter("all");
      setTimeout(() => {
        document
          .getElementById(`vertical-${slug}`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return;
    }
    document
      .getElementById(`vertical-${slug}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (sortedVerticals.length === 0 || publishedSecretaries.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="management-secretaries-heading"
      className="relative border-t border-white/15 bg-[#090909] pt-16 sm:pt-24 pb-20 sm:pb-28 overflow-hidden"
    >
      {/* Subtle Geometric CSA Mark Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-10 opacity-[0.045] hidden lg:block"
      >
        <CSALogoMark size={380} />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 space-y-14 sm:space-y-16">
        {/* Section Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/10 pb-10">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-6 h-[2px] bg-[#F15A24]" aria-hidden="true" />
              <span className="font-tech text-[11px] uppercase tracking-[0.22em] text-[#F15A24]">
                MANAGEMENT SECRETARIES · 2026–27
              </span>
            </div>

            <h2
              id="management-secretaries-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.03] text-[#F4F1EC]"
            >
              The People Behind{" "}
              <span className="font-editorial italic font-normal text-[#F15A24]">
                Every Detail.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#92949A] max-w-2xl leading-relaxed">
              From creating experiences and managing operations to building
              industry relationships, the management secretaries bring every
              aspect of CSA to life.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="rounded-2xl bg-[#17191D] border border-white/10 px-5 py-4 flex items-center gap-4">
              <span className="w-10 h-10 rounded-xl bg-[#090909] border border-[#F15A24]/35 flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4 text-[#F15A24]" />
              </span>
              <div>
                <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#92949A]">
                  Execution Structure
                </p>
                <p className="font-display text-sm font-bold text-[#F4F1EC] mt-0.5">
                  {publishedSecretaries.length} Secretaries ·{" "}
                  {sortedVerticals.length} Verticals
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Organisational Overview (4 Clickable Vertical Navigation Cards) */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#92949A]">
              Organisational Overview
            </p>

            {/* Compact Filter Switcher */}
            <div
              role="group"
              aria-label="Filter management secretaries by vertical"
              className="flex flex-wrap gap-1.5"
            >
              <button
                type="button"
                aria-pressed={activeFilter === "all"}
                onClick={() => setActiveFilter("all")}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium border transition-colors",
                  activeFilter === "all"
                    ? "bg-[#F15A24] text-[#090909] border-[#F15A24] font-semibold"
                    : "bg-[#17191D] text-[#92949A] border-white/10 hover:text-[#F4F1EC]"
                )}
              >
                All ({publishedSecretaries.length})
              </button>
              {sortedVerticals.map((v, idx) => {
                const count = secretariesByVertical.get(v.id)?.length || 0;
                return (
                  <button
                    key={v.id}
                    type="button"
                    aria-pressed={activeFilter === v.id}
                    onClick={() => {
                      setActiveFilter(v.id);
                      setActiveVerticalId(v.id);
                    }}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium border transition-colors",
                      activeFilter === v.id
                        ? "bg-[#F15A24] text-[#090909] border-[#F15A24] font-semibold"
                        : "bg-[#17191D] text-[#92949A] border-white/10 hover:text-[#F4F1EC]"
                    )}
                  >
                    0{idx + 1} · {v.title} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {sortedVerticals.map((v, idx) => {
              const num = `0${idx + 1}`;
              const count = secretariesByVertical.get(v.id)?.length || 0;
              const isActive =
                activeFilter === v.id ||
                (activeFilter === "all" && activeVerticalId === v.id);
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => jumpToVertical(v.id, v.slug)}
                  className={cn(
                    "group text-left rounded-2xl p-4 sm:p-5 border transition-all flex flex-col justify-between gap-3",
                    isActive
                      ? "bg-[#17191D] border-[#F15A24]/60"
                      : "bg-[#111317] border-white/10 hover:border-white/25"
                  )}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-tech text-xs font-semibold text-[#F15A24]">
                      {num}
                    </span>
                    <span className="inline-flex items-center gap-1 font-tech text-[10px] uppercase tracking-wider text-[#92949A] group-hover:text-[#F4F1EC]">
                      {count} {count === 1 ? "Member" : "Members"}
                      <ArrowDownRight className="w-3.5 h-3.5 text-[#F15A24]" />
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-bold text-[#F4F1EC] group-hover:text-[#F15A24] transition-colors">
                      {v.title}
                    </h3>
                    <p className="text-xs text-[#92949A] line-clamp-2 leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Distinct Four-Vertical Sections */}
        <div className="space-y-16 sm:space-y-20">
          {visibleVerticals.map((v) => {
            const members = secretariesByVertical.get(v.id) || [];
            const globalIdx = sortedVerticals.findIndex((sv) => sv.id === v.id);
            const num = `0${globalIdx + 1}`;
            const slug = v.slug.toLowerCase();

            if (members.length === 0) return null;

            // 1. MEDIA & CREATIVE — Expressive editorial asymmetric composition
            if (slug.includes("media") || v.id === "sec-vert-media") {
              return (
                <div
                  key={v.id}
                  id={`vertical-${v.slug}`}
                  className="scroll-mt-28 space-y-7 pt-8 border-t border-white/10"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                    <div className="lg:col-span-7 space-y-2">
                      <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                        {num} — VERTICAL
                      </span>
                      <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F1EC]">
                        {v.title}
                      </h3>
                    </div>
                    <p className="lg:col-span-5 text-sm text-[#92949A] leading-relaxed lg:text-right">
                      {v.description}
                    </p>
                  </div>

                  {/* Asymmetric 6-col layout (2 wide cards top, 3 balanced cards bottom when 5 members) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
                    {members.map((sec, i) => {
                      const spanClass =
                        members.length === 5
                          ? i < 2
                            ? "lg:col-span-3"
                            : "lg:col-span-2"
                          : "lg:col-span-2";
                      return (
                        <SecretaryCard
                          key={sec.id}
                          secretary={sec}
                          verticalTitle={v.title}
                          index={i}
                          variant="editorial"
                          className={spanClass}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            }

            // 2. EVENTS & OPERATIONS — Structured modular coordination grid
            if (slug.includes("operations") || v.id === "sec-vert-ops") {
              return (
                <div
                  key={v.id}
                  id={`vertical-${v.slug}`}
                  className="scroll-mt-28 space-y-7 pt-8 border-t border-white/10"
                >
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="space-y-1.5">
                      <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                        {num} — VERTICAL
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EC]">
                        {v.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#92949A] max-w-md leading-relaxed">
                      {v.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {members.map((sec, i) => (
                      <SecretaryCard
                        key={sec.id}
                        secretary={sec}
                        verticalTitle={v.title}
                        index={i}
                        variant="modular"
                        sequenceTag={`OPS-0${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              );
            }

            // 3. INDUSTRY RELATIONS & OUTREACH — Connected network-motif composition
            if (slug.includes("industry") || v.id === "sec-vert-irac") {
              return (
                <div
                  key={v.id}
                  id={`vertical-${v.slug}`}
                  className="scroll-mt-28 space-y-7 pt-8 border-t border-white/10"
                >
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="space-y-1.5">
                      <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                        {num} — VERTICAL
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EC]">
                        {v.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#92949A] max-w-md leading-relaxed">
                      {v.description}
                    </p>
                  </div>

                  <div className="relative">
                    {/* Subtle network connector line across cards on desktop */}
                    <div
                      aria-hidden="true"
                      className="hidden xl:block absolute top-0 left-7 right-7 h-px bg-gradient-to-r from-[#F15A24]/50 via-white/20 to-[#F15A24]/50"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 xl:pt-4">
                      {members.map((sec, i) => (
                        <SecretaryCard
                          key={sec.id}
                          secretary={sec}
                          verticalTitle={v.title}
                          index={i}
                          variant="network"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            // 4. FINANCE & ADMINISTRATION (and any extra admin-added verticals) — Minimal, balanced 2-col alignment
            return (
              <div
                key={v.id}
                id={`vertical-${v.slug}`}
                className="scroll-mt-28 space-y-7 pt-8 border-t border-white/10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-4 space-y-2">
                    <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                      {num} — VERTICAL
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EC]">
                      {v.title}
                    </h3>
                    <p className="text-sm text-[#92949A] leading-relaxed">
                      {v.description}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "lg:col-span-8 grid gap-5",
                      members.length === 1
                        ? "grid-cols-1 max-w-md"
                        : "grid-cols-1 sm:grid-cols-2"
                    )}
                  >
                    {members.map((sec, i) => (
                      <SecretaryCard
                        key={sec.id}
                        secretary={sec}
                        verticalTitle={v.title}
                        index={i}
                        variant="minimal"
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
