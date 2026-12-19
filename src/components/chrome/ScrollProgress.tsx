"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(ratio);
      setShowTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[70] h-[2px] bg-white/5 pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#F15A24] via-[#ff7b47] to-[#F4F1EC] transition-[width] duration-75"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={cn(
          "fixed bottom-6 left-6 z-50 glass-panel rounded-full px-3.5 py-2.5 text-xs font-tech uppercase tracking-wider text-[#F4F1EC] border border-white/15 hover:border-[#F15A24]/60 hover:text-[#F15A24] transition-all duration-300 flex items-center gap-2 shadow-xl",
          showTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        <ArrowUp className="w-3.5 h-3.5 text-[#F15A24]" />
        <span className="hidden sm:inline">Top</span>
      </button>
    </>
  );
}
