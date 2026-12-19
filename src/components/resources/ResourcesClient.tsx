"use client";

import React, { useMemo, useState } from "react";
import { BookOpen, ExternalLink, Search } from "lucide-react";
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
                  : "bg-[#17191D] text-[#92949A] border-white/10 hover:text-[#F4F1EC]"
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
            className="w-full rounded-xl bg-[#17191D] border border-white/10 pl-10 pr-4 py-2 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((res) => (
          <a
            key={res.id}
            href={res.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-[#17191D] border border-white/10 hover:border-[#F15A24]/60 p-6 flex flex-col justify-between transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-tech text-[10px] uppercase tracking-wider text-[#F15A24]">
                  {res.category}
                </span>
                {res.isPlaceholder && (
                  <span className="font-tech text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25">
                    Template
                  </span>
                )}
              </div>
              <div className="flex items-start gap-2.5">
                <BookOpen className="w-4 h-4 text-[#F15A24] shrink-0 mt-1" />
                <h3 className="font-display text-lg font-bold text-[#F4F1EC] group-hover:text-[#F15A24] transition-colors">
                  {res.title}
                </h3>
              </div>
              <p className="text-xs text-[#92949A] leading-relaxed">
                {res.description}
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between text-xs text-[#92949A]">
              <span>
                {res.domain} · {res.author}
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-[#F15A24]" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
