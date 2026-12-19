"use client";

import React, { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduced || window.innerWidth < 1024) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, [role='button'], input, select, textarea, [data-cursor='active']"
      );
      setActive(Boolean(interactive));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[120]"
    >
      <div
        className="fixed top-0 left-0 rounded-full border transition-all duration-150 ease-out"
        style={{
          width: active ? 38 : 22,
          height: active ? 38 : 22,
          borderColor: active
            ? "rgba(241, 90, 36, 0.85)"
            : "rgba(244, 241, 236, 0.32)",
          backgroundColor: active
            ? "rgba(241, 90, 36, 0.08)"
            : "transparent",
          transform: `translate3d(${pos.x - (active ? 19 : 11)}px, ${
            pos.y - (active ? 19 : 11)
          }px, 0)`,
        }}
      />
      <div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#F15A24]"
        style={{
          transform: `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`,
        }}
      />
    </div>
  );
}
