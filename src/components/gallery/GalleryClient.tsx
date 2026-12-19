"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import type { GalleryItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [album, setAlbum] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const albums = useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.album)))],
    [items]
  );

  const filtered = useMemo(() => {
    if (album === "All") return items;
    return items.filter((i) => i.album === album);
  }, [items, album]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, filtered.length]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="space-y-8">
      {/* Album Filters */}
      <div className="flex flex-wrap gap-2">
        {albums.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => {
              setAlbum(a);
              setActiveIndex(null);
            }}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-medium border transition-colors",
              album === a
                ? "bg-[#F15A24] text-[#090909] border-[#F15A24] font-semibold"
                : "bg-[#17191D] text-[#92949A] border-white/10 hover:text-[#F4F1EC]"
            )}
          >
            {a}
          </button>
        ))}
      </div>

      {/* Responsive Masonry Columns */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="break-inside-avoid group relative w-full text-left rounded-2xl overflow-hidden bg-[#17191D] border border-white/10 hover:border-[#F15A24]/60 transition-all block"
          >
            <div
              className={cn(
                "w-full bg-[#090909] flex items-center justify-center p-6",
                item.aspect === "tall" && "aspect-[3/4]",
                item.aspect === "wide" && "aspect-[16/10]",
                item.aspect === "square" && "aspect-square"
              )}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-4 space-y-1.5 border-t border-white/10">
              <div className="flex items-center justify-between gap-2">
                <span className="font-tech text-[10px] uppercase tracking-wider text-[#F15A24]">
                  {item.album} · {item.date}
                </span>
                <Maximize2 className="w-3.5 h-3.5 text-[#92949A] group-hover:text-[#F15A24]" />
              </div>
              <h3 className="font-display text-base font-bold text-[#F4F1EC]">
                {item.title}
              </h3>
              <p className="text-xs text-[#92949A] leading-relaxed">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen Keyboard-Navigable Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-tech text-xs uppercase tracking-wider text-[#F15A24]">
                {activeItem.album} · {activeIndex + 1} / {filtered.length}
              </p>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#F4F1EC]">
                {activeItem.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="p-2.5 rounded-full bg-white/10 hover:bg-[#F15A24] hover:text-[#090909] text-[#F4F1EC] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4">
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (activeIndex - 1 + filtered.length) % filtered.length
                )
              }
              aria-label="Previous image"
              className="absolute left-0 sm:left-4 p-3 rounded-full bg-black/70 border border-white/15 text-[#F4F1EC] hover:border-[#F15A24]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={activeItem.imageUrl}
              alt={activeItem.title}
              className="max-h-[68vh] max-w-[82vw] object-contain rounded-xl"
            />

            <button
              type="button"
              onClick={() =>
                setActiveIndex((activeIndex + 1) % filtered.length)
              }
              aria-label="Next image"
              className="absolute right-0 sm:right-4 p-3 rounded-full bg-black/70 border border-white/15 text-[#F4F1EC] hover:border-[#F15A24]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center space-y-1 max-w-2xl mx-auto">
            <p className="text-sm text-[#F4F1EC]/90">{activeItem.caption}</p>
            <p className="font-tech text-[11px] text-[#92949A]">
              Use ← / → arrow keys to navigate · ESC to close
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
