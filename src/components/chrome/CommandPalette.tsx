"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Calendar,
  Compass,
  Users,
  FolderGit2,
  BookOpen,
  Award,
  Image as ImageIcon,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  X,
} from "lucide-react";

interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  group: string;
  href: string;
  icon: React.ReactNode;
}

const STATIC_ITEMS: PaletteItem[] = [
  {
    id: "home",
    label: "Home — Turning Concepts into Reality",
    hint: "/",
    group: "Pages",
    href: "/",
    icon: <Sparkles className="w-4 h-4 text-[#F15A24]" />,
  },
  {
    id: "about",
    label: "About CSA VIT Pune",
    hint: "History, Vision, Mission",
    group: "Pages",
    href: "/about",
    icon: <Compass className="w-4 h-4 text-[#F15A24]" />,
  },
  {
    id: "events",
    label: "Events & Competitions",
    hint: "CodeVerse'26, Cyber Shield, Upcoming",
    group: "Pages",
    href: "/events",
    icon: <Calendar className="w-4 h-4 text-[#F15A24]" />,
  },
  {
    id: "domains",
    label: "Technical Domains",
    hint: "Dev, AI/ML, Cybersecurity, CP, Emerging Tech",
    group: "Pages",
    href: "/domains",
    icon: <Compass className="w-4 h-4 text-[#F15A24]" />,
  },
  {
    id: "team",
    label: "Team & Leadership Roster",
    hint: "Faculty, Core 2025–26, Verticals",
    group: "Pages",
    href: "/team",
    icon: <Users className="w-4 h-4 text-[#F15A24]" />,
  },
  {
    id: "projects",
    label: "Student Projects Portfolio",
    hint: "Open-source builds & case studies",
    group: "Pages",
    href: "/projects",
    icon: <FolderGit2 className="w-4 h-4 text-[#F15A24]" />,
  },
  {
    id: "gallery",
    label: "Media Gallery",
    hint: "Albums & lightbox",
    group: "Pages",
    href: "/gallery",
    icon: <ImageIcon className="w-4 h-4 text-[#F15A24]" />,
  },
  {
    id: "resources",
    label: "Learning Resources",
    hint: "Tutorials, Beyond The Cutoff, Tools",
    group: "Pages",
    href: "/resources",
    icon: <BookOpen className="w-4 h-4 text-[#F15A24]" />,
  },
  {
    id: "achievements",
    label: "Achievements & Milestones",
    hint: "Verified recognitions",
    group: "Pages",
    href: "/achievements",
    icon: <Award className="w-4 h-4 text-[#F15A24]" />,
  },
  {
    id: "contact",
    label: "Contact & Campus Affiliation",
    hint: "VIT Pune, Socials, Message",
    group: "Pages",
    href: "/contact",
    icon: <Compass className="w-4 h-4 text-[#F15A24]" />,
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
    hint: "Membership, Events, Operations",
    group: "Pages",
    href: "/faq",
    icon: <BookOpen className="w-4 h-4 text-[#F15A24]" />,
  },
  {
    id: "admin",
    label: "Admin Dashboard",
    hint: "Protected Operations & RBAC",
    group: "Operations",
    href: "/admin",
    icon: <ShieldCheck className="w-4 h-4 text-[#F15A24]" />,
  },
];

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [dynamicEvents, setDynamicEvents] = useState<PaletteItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const closePalette = () => {
    setQuery("");
    setSelectedIndex(0);
    onOpenChange(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          closePalette();
        } else {
          setQuery("");
          setSelectedIndex(0);
          onOpenChange(true);
        }
      } else if (e.key === "Escape" && open) {
        closePalette();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useEffect(() => {
    if (!open) return;
    fetch("/api/public")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!payload?.events) return;
        const items: PaletteItem[] = payload.events.map(
          (ev: { id: string; title: string; category: string; slug: string }) => ({
            id: `ev-${ev.id}`,
            label: ev.title,
            hint: `${ev.category} · Event`,
            group: "Events",
            href: `/events/${ev.slug}`,
            icon: <Calendar className="w-4 h-4 text-[#F15A24]" />,
          })
        );
        setDynamicEvents(items);
      })
      .catch(() => {});
  }, [open]);

  const filtered = useMemo(() => {
    const all = [...STATIC_ITEMS, ...dynamicEvents];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query, dynamicEvents]);

  useEffect(() => {
    if (!open) return;
    const onNav = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        onOpenChange(false);
        router.push(filtered[selectedIndex].href);
      }
    };
    window.addEventListener("keydown", onNav);
    return () => window.removeEventListener("keydown", onNav);
  }, [open, filtered, selectedIndex, onOpenChange, router]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-[110] flex items-start justify-center pt-[12vh] px-4"
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={() => onOpenChange(false)}
      />
      <div className="relative w-full max-w-xl glass-panel rounded-2xl border border-white/15 bg-[#121418] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-[#F15A24] shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to pages, events, domains, or admin..."
            className="w-full bg-transparent text-sm text-[#F4F1EC] placeholder:text-[#92949A] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close command palette"
            className="p-1 text-[#92949A] hover:text-[#F4F1EC]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#92949A]">
              No matching routes or events found.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => {
                  onOpenChange(false);
                  router.push(item.href);
                }}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                  idx === selectedIndex
                    ? "bg-[#F15A24]/15 border border-[#F15A24]/40 text-[#F4F1EC]"
                    : "border border-transparent hover:bg-white/5 text-[#F4F1EC]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="shrink-0">{item.icon}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{item.label}</p>
                    <p className="text-xs text-[#92949A] truncate">
                      {item.group} · {item.hint}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#92949A] shrink-0" />
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-tech text-[#92949A]">
          <span>↑↓ Navigate · ↵ Open</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
}
