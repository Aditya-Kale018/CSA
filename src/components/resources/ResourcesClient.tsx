"use client";

import React, { useMemo, useState } from "react";
import { BookOpen, ExternalLink, Search, PlayCircle } from "lucide-react";
import type { ResourceItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ResourcesClient({ resources }: { resources: ResourceItem[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(resources.map((r) => r.category)))],
    [resources]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      if (category !== "All" && r.category !== category) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.domain.toLowerCase().includes(q)
      );
    });
  }, [resources, category, query]);

  const showSpotlight =
    category === "All" && !query.trim() && filtered.length >= 5;
  const spotlight = showSpotlight ? filtered[0] : null;
  const gridItems = showSpotlight ? filtered.slice(1) : filtered;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "px-3.5 py-2 rounded-full text-xs font-medium border transition-colors",
                category === cat
                  ? "bg-[#F15A24] text-[#090909] border-[#F15A24] font-semibold"
                  : "bg-[#14161A] text-[#92949A] border-white/10 hover:text-[#F4F1EC]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#92949A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tutorials, docs, tools..."
            className="w-full rounded-xl bg-[#14161A] border border-white/10 pl-10 pr-4 py-2 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
          />
        </div>
      </div>

      {/* Featured Spotlight Card (Balances 5-Item Layout -> Spotlight + 2x2 Grid) */}
      {spotlight && (
        <a
          href={spotlight.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-3xl bg-gradient-to-br from-[#17191D] to-[#101216] border border-[#F15A24]/40 hover:border-[#F15A24] p-7 sm:p-9 transition-all"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 font-tech text-[10px] uppercase tracking-[0.2em] text-[#F15A24]">
                <PlayCircle className="w-3.5 h-3.5" />
                Featured Series · {spotlight.category}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EC] group-hover:text-[#F15A24] transition-colors">
                {spotlight.title}
              </h2>
              <p className="text-sm text-[#92949A] leading-relaxed">
                {spotlight.description}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F15A24] text-[#090909] font-semibold text-xs px-5 py-3 shrink-0">
              Watch on YouTube <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </div>
        </a>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {gridItems.map((res) => (
          <a
            key={res.id}
            href={res.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-[#14161A] border border-white/10 hover:border-[#F15A24]/60 p-6 flex flex-col justify-between transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-tech text-[10px] uppercase tracking-wider text-[#F15A24]">
                  {res.category}
                </span>
                <span className="font-tech text-[10px] text-[#92949A]">
                  {res.domain}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <BookOpen className="w-4 h-4 text-[#F15A24] shrink-0 mt-1" />
                <h3 className="font-display text-lg font-bold text-[#F4F1EC] group-hover:text-[#F15A24] transition-colors">
                  {res.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#92949A] leading-relaxed">
                {res.description}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#92949A]">
              <span>{res.author}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#F15A24]" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
