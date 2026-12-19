"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FaqGroup {
  id: string;
  label: string;
  items: Array<{ q: string; a: string }>;
}

const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "about",
    label: "CSA & Community",
    items: [
      {
        q: "What is the Computer Student Association (CSA) at VIT Pune?",
        a: "CSA is a student-driven technical association at Vishwakarma Institute of Technology, Pune focused on peer-to-peer learning, coding competitions (such as CodeVerse'26), industry speaker sessions (such as Cyber Shield), and senior mentorship series (Beyond The Cutoff).",
      },
      {
        q: "Are the technical domains official academic departments?",
        a: "No. Domains like Development, AI & ML, Cybersecurity, Competitive Programming, and Emerging Technologies are student-led exploration tracks inside CSA for workshops and study groups — not official academic departments of VIT Pune.",
      },
      {
        q: "Who mentors CSA?",
        a: "CSA is guided by Faculty Advisor Dr. Shailaja Uke and the Head of Computer Engineering Prof. Dr. Sandip Shinde at VIT Pune.",
      },
    ],
  },
  {
    id: "events",
    label: "Events & Registrations",
    items: [
      {
        q: "How do I register for an upcoming CSA event?",
        a: "Open the Events page, select any event marked Upcoming · Open, and complete either the individual or team registration form. You will immediately receive a unique confirmation code.",
      },
      {
        q: "Can students from branches outside Computer Engineering join events?",
        a: "Unless an event specifies otherwise in its Eligibility section, VIT Pune students across branches are welcome to participate.",
      },
      {
        q: "Where can I view results or media from past events like CodeVerse'26?",
        a: "Each completed event page includes a published Results section and linked gallery albums when uploaded by the committee.",
      },
    ],
  },
  {
    id: "community",
    label: "Community & Contact",
    items: [
      {
        q: "How can I connect with CSA or propose a speaker session?",
        a: "Visit the Contact page to send an inquiry directly to the CSA committee, or reach out via our official Instagram (@vitpune_csa) and LinkedIn channels.",
      },
      {
        q: "Do first-year students need prior experience to attend CSA events?",
        a: "No prior experience is required for speaker sessions, Beyond The Cutoff episodes, or open workshops. Everyone curious to learn is welcome.",
      },
    ],
  },
  {
    id: "platform",
    label: "Platform & Data",
    items: [
      {
        q: "Is there a quick keyboard shortcut to navigate the site?",
        a: "Yes — press Cmd + K (macOS) or Ctrl + K (Windows/Linux) from any page to open the command palette.",
      },
      {
        q: "How does the Admin Portal work?",
        a: "Authorized committee members sign in at /admin using role-based access control (Super Admin, Event Manager, Content Editor) to manage events, registrations, CSV exports, team rosters, and announcements.",
      },
    ],
  },
];

export function FaqClient() {
  const [activeGroup, setActiveGroup] = useState(FAQ_GROUPS[0].id);
  const [openKey, setOpenKey] = useState<string | null>("about-0");

  const currentGroup =
    FAQ_GROUPS.find((g) => g.id === activeGroup) || FAQ_GROUPS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Sticky Topics Sidebar (CESAC-inspired clarity) */}
      <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-2">
        <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#92949A] mb-3">
          Topics
        </p>
        {FAQ_GROUPS.map((grp) => (
          <button
            key={grp.id}
            type="button"
            onClick={() => {
              setActiveGroup(grp.id);
              setOpenKey(`${grp.id}-0`);
            }}
            className={cn(
              "w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium border transition-colors text-left",
              activeGroup === grp.id
                ? "bg-[#F15A24] text-[#090909] border-[#F15A24] font-semibold"
                : "bg-[#17191D] text-[#F4F1EC] border-white/10 hover:border-white/25"
            )}
          >
            <span>{grp.label}</span>
            <span className="font-tech text-xs opacity-75">
              {grp.items.length}
            </span>
          </button>
        ))}
      </div>

      {/* Accordion Panel */}
      <div className="lg:col-span-8 space-y-3">
        {currentGroup.items.map((item, idx) => {
          const key = `${currentGroup.id}-${idx}`;
          const isOpen = openKey === key;
          return (
            <div
              key={key}
              className="rounded-2xl bg-[#17191D] border border-white/10 overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenKey(isOpen ? null : key)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-display font-semibold text-base sm:text-lg text-[#F4F1EC]">
                  {item.q}
                </span>
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-[#F15A24] shrink-0 transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-sm text-[#92949A] leading-relaxed border-t border-white/5 pt-4">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
