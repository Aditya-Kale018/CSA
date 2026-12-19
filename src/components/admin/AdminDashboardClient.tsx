"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  ClipboardList,
  Users,
  FolderGit2,
  Image as ImageIcon,
  BookOpen,
  Megaphone,
  Award,
  Mail,
  Settings,
  LogOut,
  Download,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Database,
  Shield,
} from "lucide-react";
import type {
  AdminSession,
  CsaDatabase,
  EventItem,
  TeamMember,
  ProjectItem,
  GalleryItem,
  ResourceItem,
  AnnouncementItem,
  AchievementItem,
} from "@/lib/types";
import type { StorageMode } from "@/lib/store";
import { CSALogoMark } from "@/components/brand/CSALogoMark";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";
import { cn } from "@/lib/utils";

type SectionKey =
  | "overview"
  | "events"
  | "registrations"
  | "team"
  | "projects"
  | "gallery"
  | "resources"
  | "announcements"
  | "achievements"
  | "messages"
  | "settings";

const SIDEBAR_ITEMS: Array<{
  key: SectionKey;
  label: string;
  icon: React.ReactNode;
}> = [
  { key: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
  { key: "events", label: "Events", icon: <Calendar className="w-4 h-4" /> },
  { key: "registrations", label: "Registrations", icon: <ClipboardList className="w-4 h-4" /> },
  { key: "team", label: "Team", icon: <Users className="w-4 h-4" /> },
  { key: "projects", label: "Projects", icon: <FolderGit2 className="w-4 h-4" /> },
  { key: "gallery", label: "Gallery", icon: <ImageIcon className="w-4 h-4" /> },
  { key: "resources", label: "Resources", icon: <BookOpen className="w-4 h-4" /> },
  { key: "announcements", label: "Announcements", icon: <Megaphone className="w-4 h-4" /> },
  { key: "achievements", label: "Achievements", icon: <Award className="w-4 h-4" /> },
  { key: "messages", label: "Messages", icon: <Mail className="w-4 h-4" /> },
  { key: "settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
];

function roleAllows(role: AdminSession["role"], key: SectionKey): boolean {
  if (role === "super_admin") return true;
  if (role === "event_manager") {
    return ["overview", "events", "registrations", "announcements", "gallery"].includes(key);
  }
  return [
    "overview",
    "team",
    "projects",
    "gallery",
    "resources",
    "announcements",
    "achievements",
  ].includes(key);
}

export function AdminDashboardClient({
  initialData,
  session,
  initialStorageMode,
}: {
  initialData: CsaDatabase;
  session: AdminSession;
  initialStorageMode: StorageMode;
}) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [data, setData] = useState<CsaDatabase>(initialData);
  const [storageMode, setStorageMode] = useState<StorageMode>(initialStorageMode);
  const [active, setActive] = useState<SectionKey>("overview");
  const [regEventFilter, setRegEventFilter] = useState("all");

  // Modal state for creating/editing entities
  const [eventModal, setEventModal] = useState<Partial<EventItem> | null>(null);
  const [teamModal, setTeamModal] = useState<Partial<TeamMember> | null>(null);
  const [projectModal, setProjectModal] = useState<Partial<ProjectItem> | null>(null);
  const [galleryModal, setGalleryModal] = useState<Partial<GalleryItem> | null>(null);
  const [resourceModal, setResourceModal] = useState<Partial<ResourceItem> | null>(null);
  const [announcementModal, setAnnouncementModal] =
    useState<Partial<AnnouncementItem> | null>(null);
  const [achievementModal, setAchievementModal] =
    useState<Partial<AchievementItem> | null>(null);
  const [settingsDraft, setSettingsDraft] = useState(initialData.settings);

  const mutate = async (payload: Record<string, unknown>, successMsg: string) => {
    try {
      const res = await fetch("/api/admin/mutate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Operation failed.");
      setData(json.data);
      setStorageMode(json.storageMode);
      pushToast({ kind: "success", title: successMsg });
      return true;
    } catch (err) {
      pushToast({
        kind: "error",
        title: "Action Failed",
        description: err instanceof Error ? err.message : "Unknown error",
      });
      return false;
    }
  };

  const signOut = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  const visibleTabs = SIDEBAR_ITEMS.filter((item) =>
    roleAllows(session.role, item.key)
  );

  const filteredRegistrations =
    regEventFilter === "all"
      ? data.registrations
      : data.registrations.filter((r) => r.eventId === regEventFilter);

  return (
    <div className="min-h-screen bg-[#090909] text-[#F4F1EC] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 shrink-0 bg-[#111317] border-b lg:border-b-0 lg:border-r border-white/10 p-5 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-black border border-white/15 flex items-center justify-center">
                <CSALogoMark size={18} />
              </span>
              <div>
                <p className="font-display font-bold text-sm leading-none">
                  CSA Admin
                </p>
                <p className="font-tech text-[9px] uppercase tracking-widest text-[#F15A24] mt-0.5">
                  {session.role}
                </p>
              </div>
            </Link>
            <Link
              href="/"
              title="View Public Site"
              className="text-xs text-[#92949A] hover:text-[#F4F1EC] p-1.5 rounded-lg border border-white/10"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
            {visibleTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActive(tab.key)}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors text-left",
                  active === tab.key
                    ? "bg-[#F15A24] text-[#090909] font-semibold"
                    : "text-[#92949A] hover:text-[#F4F1EC] hover:bg-white/5"
                )}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
          <div className="rounded-xl bg-[#090909] border border-white/10 p-3 space-y-1">
            <div className="flex items-center gap-1.5 font-tech text-[10px] uppercase text-[#F15A24]">
              <Database className="w-3 h-3" />
              {storageMode === "supabase" ? "Supabase Live" : "Local JSON Store"}
            </div>
            <p className="text-[11px] text-[#92949A] truncate">
              {session.email}
            </p>
          </div>

          <button
            type="button"
            onClick={signOut}
            className="w-full rounded-xl border border-white/10 hover:border-red-500/40 hover:text-red-300 py-2 px-3 flex items-center justify-center gap-2 text-xs text-[#92949A] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-5 sm:p-8 lg:p-10 overflow-x-hidden space-y-8">
        {/* OVERVIEW */}
        {active === "overview" && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-tech text-xs uppercase tracking-[0.2em] text-[#F15A24]">
                  Operations Overview
                </p>
                <h1 className="font-display text-3xl font-bold mt-1">
                  Welcome back, {session.name}
                </h1>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#17191D] border border-white/10 px-4 py-2 text-xs font-tech">
                <Shield className="w-3.5 h-3.5 text-[#F15A24]" />
                RBAC Role: {session.role}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Events", val: data.events.length },
                { label: "Registrations", val: data.registrations.length },
                { label: "Team Members", val: data.team.length },
                { label: "Projects", val: data.projects.length },
                { label: "Gallery Items", val: data.gallery.length },
                { label: "Resources", val: data.resources.length },
                { label: "Announcements", val: data.announcements.length },
                { label: "Contact Inbox", val: data.messages.length },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#17191D] border border-white/10 p-5"
                >
                  <p className="font-tech text-[10px] uppercase tracking-wider text-[#92949A]">
                    {stat.label}
                  </p>
                  <p className="font-display text-3xl font-bold text-[#F4F1EC] mt-2">
                    {stat.val}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#17191D] border border-white/10 p-6 space-y-2 text-sm text-[#92949A]">
              <p className="font-display font-bold text-[#F4F1EC]">
                Persistence Status:{" "}
                <span className="text-[#F15A24]">
                  {storageMode === "supabase"
                    ? "Connected to Supabase PostgreSQL"
                    : "Local Server Store (.data/csa-db.json)"}
                </span>
              </p>
              <p className="text-xs leading-relaxed">
                All edits, registrations, CSV exports, and site updates are
                persisted on the server. To connect production Supabase
                PostgreSQL &amp; Auth, populate{" "}
                <code className="text-[#F4F1EC]">NEXT_PUBLIC_SUPABASE_URL</code>
                , <code className="text-[#F4F1EC]">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>,
                and <code className="text-[#F4F1EC]">SUPABASE_SERVICE_ROLE_KEY</code>{" "}
                and run <code className="text-[#F4F1EC]">supabase/schema.sql</code>.
              </p>
            </div>
          </div>
        )}

        {/* EVENTS */}
        {active === "events" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold">
                  Events Manager
                </h1>
                <p className="text-xs text-[#92949A]">
                  Create, edit, toggle registrations, and publish results.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEventModal({
                    title: "",
                    tagline: "",
                    category: "Hackathon",
                    status: "upcoming",
                    featured: true,
                    date: "TBA",
                    time: "10:00 AM",
                    venue: "VIT Pune Campus",
                    teamSizeMin: 1,
                    teamSizeMax: 4,
                    fee: "Free",
                    registrationOpen: true,
                    posterUrl: "/images/csa-logo-original.jpg",
                    summary: "",
                    description: "",
                    schedule: [],
                    eligibility: ["Open to VIT Pune students."],
                    rules: ["Follow event integrity rules."],
                    faqs: [],
                    results: [],
                    isPlaceholder: false,
                  })
                }
                className="rounded-xl bg-[#F15A24] text-[#090909] font-semibold text-xs px-4 py-2.5 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> New Event
              </button>
            </div>

            <div className="space-y-3">
              {data.events.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-2xl bg-[#17191D] border border-white/10 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-bold text-base">
                        {ev.title}
                      </span>
                      <span className="font-tech text-[10px] uppercase px-2 py-0.5 rounded bg-white/5 text-[#F15A24]">
                        {ev.status}
                      </span>
                      <span className="font-tech text-[10px] uppercase px-2 py-0.5 rounded bg-white/5 text-[#92949A]">
                        {ev.registrationOpen ? "Reg Open" : "Reg Closed"}
                      </span>
                    </div>
                    <p className="text-xs text-[#92949A]">
                      {ev.category} · {ev.date} · {ev.venue}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        mutate(
                          {
                            section: "events",
                            action: "upsert",
                            item: {
                              ...ev,
                              registrationOpen: !ev.registrationOpen,
                            },
                          },
                          `Updated registration status for ${ev.title}`
                        )
                      }
                      className="rounded-lg border border-white/10 px-3 py-1.5 text-xs hover:border-[#F15A24]"
                    >
                      {ev.registrationOpen ? "Close Reg" : "Open Reg"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEventModal(ev)}
                      className="rounded-lg border border-white/10 px-3 py-1.5 text-xs hover:border-[#F15A24] inline-flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        mutate(
                          { section: "events", action: "delete", id: ev.id },
                          "Event deleted"
                        )
                      }
                      className="rounded-lg border border-red-500/30 text-red-300 px-3 py-1.5 text-xs hover:bg-red-500/10"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REGISTRATIONS */}
        {active === "registrations" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold">
                  Registrations ({filteredRegistrations.length})
                </h1>
                <p className="text-xs text-[#92949A]">
                  Inspect participants and export RFC-4180 CSV reports.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={regEventFilter}
                  onChange={(e) => setRegEventFilter(e.target.value)}
                  className="rounded-xl bg-[#17191D] border border-white/10 px-3 py-2 text-xs text-[#F4F1EC]"
                >
                  <option value="all">All Events</option>
                  {data.events.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.title}
                    </option>
                  ))}
                </select>
                <a
                  href={
                    regEventFilter === "all"
                      ? "/api/admin/export"
                      : `/api/admin/export?eventId=${encodeURIComponent(
                          regEventFilter
                        )}`
                  }
                  className="rounded-xl bg-[#F15A24] text-[#090909] font-semibold text-xs px-4 py-2 inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </a>
              </div>
            </div>

            {filteredRegistrations.length === 0 ? (
              <div className="rounded-2xl bg-[#17191D] border border-white/10 p-10 text-center text-sm text-[#92949A]">
                No registrations recorded yet for this filter.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredRegistrations.map((reg) => (
                  <div
                    key={reg.id}
                    className="rounded-2xl bg-[#17191D] border border-white/10 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-tech text-[#F15A24] font-bold">
                          {reg.confirmationCode}
                        </span>
                        <span className="font-display text-sm font-bold text-[#F4F1EC]">
                          {reg.leaderName}
                        </span>
                        {reg.teamName && (
                          <span className="px-2 py-0.5 rounded bg-white/5 text-[#F4F1EC]">
                            Team: {reg.teamName}
                          </span>
                        )}
                      </div>
                      <p className="text-[#92949A]">
                        {reg.eventTitle} · {reg.leaderEmail} · {reg.leaderPhone} ·{" "}
                        {reg.branch} ({reg.year}) · PRN: {reg.prn}
                      </p>
                      {reg.members.length > 0 && (
                        <p className="text-[#92949A]">
                          Teammates:{" "}
                          {reg.members.map((m) => `${m.name} (${m.prn})`).join(", ")}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={reg.status}
                        onChange={(e) =>
                          mutate(
                            {
                              section: "registrations",
                              action: "update_status",
                              id: reg.id,
                              status: e.target.value,
                            },
                            "Updated registration status"
                          )
                        }
                        className="rounded-lg bg-[#090909] border border-white/10 px-2.5 py-1.5 text-xs"
                      >
                        <option value="confirmed">confirmed</option>
                        <option value="waitlisted">waitlisted</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          mutate(
                            {
                              section: "registrations",
                              action: "delete",
                              id: reg.id,
                            },
                            "Registration deleted"
                          )
                        }
                        className="rounded-lg border border-red-500/30 text-red-300 p-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TEAM */}
        {active === "team" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-2xl font-bold">
                Team Management ({data.team.length})
              </h1>
              <button
                type="button"
                onClick={() =>
                  setTeamModal({
                    name: "",
                    role: "",
                    vertical: "technical",
                    designation: "",
                    yearBranch: "Computer Engineering · VIT Pune",
                    bio: "",
                    linkedin: "",
                    isPlaceholder: false,
                  })
                }
                className="rounded-xl bg-[#F15A24] text-[#090909] font-semibold text-xs px-4 py-2.5 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Member
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.team.map((tm) => {
                const isPresident = tm.role.toLowerCase() === "president";
                return (
                  <div
                    key={tm.id}
                    className={cn(
                      "rounded-2xl p-5 flex items-start justify-between gap-4 border",
                      isPresident
                        ? "bg-[#23140E] border-[#F15A24]"
                        : "bg-[#17191D] border-white/10"
                    )}
                  >
                    <div>
                      <p className="font-tech text-[10px] uppercase text-[#F15A24]">
                        {tm.vertical} · {isPresident ? "★ President" : tm.role}
                      </p>
                      <h3 className="font-display font-bold text-base mt-0.5">
                        {tm.name}
                      </h3>
                      <p className="text-xs text-[#92949A]">{tm.designation}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setTeamModal(tm)}
                        className="p-2 rounded-lg border border-white/10 text-xs"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          mutate(
                            { section: "team", action: "delete", id: tm.id },
                            "Member removed"
                          )
                        }
                        className="p-2 rounded-lg border border-red-500/30 text-red-300 text-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PROJECTS */}
        {active === "projects" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-2xl font-bold">
                Projects ({data.projects.length})
              </h1>
              <button
                type="button"
                onClick={() =>
                  setProjectModal({
                    title: "",
                    summary: "",
                    problemStatement: "",
                    techStack: ["Next.js", "TypeScript"],
                    contributors: ["CSA Member"],
                    domain: "Development",
                    featured: true,
                    githubUrl: "",
                    liveUrl: "",
                    isPlaceholder: false,
                  })
                }
                className="rounded-xl bg-[#F15A24] text-[#090909] font-semibold text-xs px-4 py-2.5 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </div>
            <div className="space-y-3">
              {data.projects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-[#17191D] border border-white/10 p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-tech text-[10px] uppercase text-[#F15A24]">
                      {p.domain}
                    </p>
                    <h3 className="font-display font-bold">{p.title}</h3>
                    <p className="text-xs text-[#92949A]">{p.summary}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setProjectModal(p)}
                      className="p-2 rounded-lg border border-white/10"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        mutate(
                          { section: "projects", action: "delete", id: p.id },
                          "Project deleted"
                        )
                      }
                      className="p-2 rounded-lg border border-red-500/30 text-red-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GALLERY */}
        {active === "gallery" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-2xl font-bold">
                Gallery ({data.gallery.length})
              </h1>
              <button
                type="button"
                onClick={() =>
                  setGalleryModal({
                    title: "",
                    album: "Events",
                    caption: "",
                    imageUrl: "/images/csa-logo-original.jpg",
                    aspect: "square",
                    date: "2026",
                    isPlaceholder: false,
                  })
                }
                className="rounded-xl bg-[#F15A24] text-[#090909] font-semibold text-xs px-4 py-2.5 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Media
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.gallery.map((g) => (
                <div
                  key={g.id}
                  className="rounded-2xl bg-[#17191D] border border-white/10 p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={g.imageUrl}
                      alt={g.title}
                      className="w-12 h-12 rounded-lg object-contain bg-black p-1 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm truncate">
                        {g.title}
                      </p>
                      <p className="text-xs text-[#92949A] truncate">
                        {g.album} · {g.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setGalleryModal(g)}
                      className="p-2 rounded-lg border border-white/10"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        mutate(
                          { section: "gallery", action: "delete", id: g.id },
                          "Media removed"
                        )
                      }
                      className="p-2 rounded-lg border border-red-500/30 text-red-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RESOURCES */}
        {active === "resources" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-2xl font-bold">
                Resources ({data.resources.length})
              </h1>
              <button
                type="button"
                onClick={() =>
                  setResourceModal({
                    title: "",
                    category: "Tutorial",
                    domain: "Development",
                    description: "",
                    url: "https://",
                    author: "CSA Technical Team",
                    updatedAt: "2026",
                    isPlaceholder: false,
                  })
                }
                className="rounded-xl bg-[#F15A24] text-[#090909] font-semibold text-xs px-4 py-2.5 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Resource
              </button>
            </div>
            <div className="space-y-3">
              {data.resources.map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl bg-[#17191D] border border-white/10 p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-tech text-[10px] uppercase text-[#F15A24]">
                      {r.category} · {r.domain}
                    </p>
                    <h3 className="font-display font-bold">{r.title}</h3>
                    <p className="text-xs text-[#92949A]">{r.url}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setResourceModal(r)}
                      className="p-2 rounded-lg border border-white/10"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        mutate(
                          { section: "resources", action: "delete", id: r.id },
                          "Resource deleted"
                        )
                      }
                      className="p-2 rounded-lg border border-red-500/30 text-red-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ANNOUNCEMENTS */}
        {active === "announcements" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-2xl font-bold">
                Announcements ({data.announcements.length})
              </h1>
              <button
                type="button"
                onClick={() =>
                  setAnnouncementModal({
                    title: "",
                    body: "",
                    category: "Notice",
                    date: "2026",
                    pinned: false,
                    author: "CSA Core Team",
                  })
                }
                className="rounded-xl bg-[#F15A24] text-[#090909] font-semibold text-xs px-4 py-2.5 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> New Notice
              </button>
            </div>
            <div className="space-y-3">
              {data.announcements.map((a) => (
                <div
                  key={a.id}
                  className="rounded-2xl bg-[#17191D] border border-white/10 p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="font-tech text-[10px] uppercase text-[#F15A24]">
                      {a.category} · {a.date}
                    </p>
                    <h3 className="font-display font-bold mt-0.5">{a.title}</h3>
                    <p className="text-xs text-[#92949A] mt-1">{a.body}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setAnnouncementModal(a)}
                      className="p-2 rounded-lg border border-white/10"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        mutate(
                          {
                            section: "announcements",
                            action: "delete",
                            id: a.id,
                          },
                          "Announcement deleted"
                        )
                      }
                      className="p-2 rounded-lg border border-red-500/30 text-red-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ACHIEVEMENTS */}
        {active === "achievements" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-2xl font-bold">
                Achievements ({data.achievements.length})
              </h1>
              <button
                type="button"
                onClick={() =>
                  setAchievementModal({
                    title: "",
                    category: "Recognition",
                    year: "2026",
                    metric: "",
                    description: "",
                    verified: true,
                    isPlaceholder: false,
                  })
                }
                className="rounded-xl bg-[#F15A24] text-[#090909] font-semibold text-xs px-4 py-2.5 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Achievement
              </button>
            </div>
            <div className="space-y-3">
              {data.achievements.map((ach) => (
                <div
                  key={ach.id}
                  className="rounded-2xl bg-[#17191D] border border-white/10 p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="font-tech text-[10px] uppercase text-[#F15A24]">
                      {ach.category} · {ach.year}
                    </p>
                    <h3 className="font-display font-bold mt-0.5">
                      {ach.title}
                    </h3>
                    <p className="text-xs text-[#92949A] mt-1">
                      {ach.description}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setAchievementModal(ach)}
                      className="p-2 rounded-lg border border-white/10"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        mutate(
                          {
                            section: "achievements",
                            action: "delete",
                            id: ach.id,
                          },
                          "Achievement removed"
                        )
                      }
                      className="p-2 rounded-lg border border-red-500/30 text-red-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTACT MESSAGES */}
        {active === "messages" && (
          <div className="space-y-6">
            <h1 className="font-display text-2xl font-bold">
              Contact Inbox ({data.messages.length})
            </h1>
            {data.messages.length === 0 ? (
              <div className="rounded-2xl bg-[#17191D] border border-white/10 p-10 text-center text-sm text-[#92949A]">
                Inbox is empty.
              </div>
            ) : (
              <div className="space-y-3">
                {data.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="rounded-2xl bg-[#17191D] border border-white/10 p-5 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold">{msg.subject}</h3>
                        <p className="text-xs text-[#92949A]">
                          From {msg.name} ({msg.email})
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          mutate(
                            {
                              section: "messages",
                              action: "update_status",
                              id: msg.id,
                              resolved: !msg.resolved,
                            },
                            "Updated inquiry status"
                          )
                        }
                        className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                          msg.resolved
                            ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                            : "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                        }`}
                      >
                        {msg.resolved ? "Resolved" : "Mark Resolved"}
                      </button>
                    </div>
                    <p className="text-xs text-[#F4F1EC]/85">{msg.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SETTINGS */}
        {active === "settings" && (
          <div className="space-y-6 max-w-2xl">
            <h1 className="font-display text-2xl font-bold">
              Website Settings
            </h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                mutate(
                  {
                    section: "settings",
                    action: "update_settings",
                    item: settingsDraft,
                  },
                  "Settings saved"
                );
              }}
              className="rounded-2xl bg-[#17191D] border border-white/10 p-6 space-y-4 text-sm"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#92949A] mb-1">
                    Academic Year
                  </label>
                  <input
                    value={settingsDraft.academicYear}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        academicYear: e.target.value,
                      })
                    }
                    className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#92949A] mb-1">
                    Official Contact Email
                  </label>
                  <input
                    value={settingsDraft.contactEmail}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        contactEmail: e.target.value,
                      })
                    }
                    className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#92949A] mb-1">
                  Campus Address
                </label>
                <textarea
                  rows={2}
                  value={settingsDraft.campusAddress}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      campusAddress: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-[#F15A24] text-[#090909] font-semibold text-xs px-5 py-2.5"
              >
                Save Website Settings
              </button>
            </form>
          </div>
        )}
      </div>

      {/* EVENT UPSERT MODAL */}
      <Modal
        open={Boolean(eventModal)}
        onClose={() => setEventModal(null)}
        title={eventModal?.id ? "Edit Event" : "Create Event"}
      >
        {eventModal && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const ok = await mutate(
                { section: "events", action: "upsert", item: eventModal },
                "Event saved"
              );
              if (ok) setEventModal(null);
            }}
            className="space-y-4 text-sm"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                placeholder="Event Title"
                value={eventModal.title || ""}
                onChange={(e) =>
                  setEventModal({ ...eventModal, title: e.target.value })
                }
                className="rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
              />
              <input
                required
                placeholder="Tagline"
                value={eventModal.tagline || ""}
                onChange={(e) =>
                  setEventModal({ ...eventModal, tagline: e.target.value })
                }
                className="rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
              />
              <select
                value={eventModal.category || "Hackathon"}
                onChange={(e) =>
                  setEventModal({
                    ...eventModal,
                    category: e.target.value as EventItem["category"],
                  })
                }
                className="rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
              >
                <option>Hackathon</option>
                <option>Coding Competition</option>
                <option>Speaker Session</option>
                <option>Workshop</option>
                <option>Series</option>
              </select>
              <select
                value={eventModal.status || "upcoming"}
                onChange={(e) =>
                  setEventModal({
                    ...eventModal,
                    status: e.target.value as EventItem["status"],
                  })
                }
                className="rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
              >
                <option value="upcoming">upcoming</option>
                <option value="completed">completed</option>
                <option value="closed">closed</option>
              </select>
              <input
                placeholder="Date"
                value={eventModal.date || ""}
                onChange={(e) =>
                  setEventModal({ ...eventModal, date: e.target.value })
                }
                className="rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
              />
              <input
                placeholder="Venue"
                value={eventModal.venue || ""}
                onChange={(e) =>
                  setEventModal({ ...eventModal, venue: e.target.value })
                }
                className="rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
              />
              <input
                placeholder="Poster URL (/images/...)"
                value={eventModal.posterUrl || ""}
                onChange={(e) =>
                  setEventModal({ ...eventModal, posterUrl: e.target.value })
                }
                className="rounded-xl bg-[#090909] border border-white/10 px-3 py-2 sm:col-span-2"
              />
            </div>
            <textarea
              required
              rows={2}
              placeholder="Summary"
              value={eventModal.summary || ""}
              onChange={(e) =>
                setEventModal({ ...eventModal, summary: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <textarea
              required
              rows={3}
              placeholder="Full description"
              value={eventModal.description || ""}
              onChange={(e) =>
                setEventModal({ ...eventModal, description: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#F15A24] text-[#090909] font-semibold py-2.5"
            >
              Save Event
            </button>
          </form>
        )}
      </Modal>

      {/* TEAM UPSERT MODAL */}
      <Modal
        open={Boolean(teamModal)}
        onClose={() => setTeamModal(null)}
        title={teamModal?.id ? "Edit Team Member" : "Add Team Member"}
      >
        {teamModal && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const ok = await mutate(
                { section: "team", action: "upsert", item: teamModal },
                "Team roster updated"
              );
              if (ok) setTeamModal(null);
            }}
            className="space-y-3 text-sm"
          >
            <input
              required
              placeholder="Full Name"
              value={teamModal.name || ""}
              onChange={(e) =>
                setTeamModal({ ...teamModal, name: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Role (e.g. President)"
                value={teamModal.role || ""}
                onChange={(e) =>
                  setTeamModal({ ...teamModal, role: e.target.value })
                }
                className="rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
              />
              <select
                value={teamModal.vertical || "core"}
                onChange={(e) =>
                  setTeamModal({
                    ...teamModal,
                    vertical: e.target.value as TeamMember["vertical"],
                  })
                }
                className="rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
              >
                <option value="faculty">faculty</option>
                <option value="leadership">leadership</option>
                <option value="core">core</option>
                <option value="technical">technical</option>
                <option value="operations">operations</option>
                <option value="creative">creative</option>
              </select>
            </div>
            <input
              required
              placeholder="Designation"
              value={teamModal.designation || ""}
              onChange={(e) =>
                setTeamModal({ ...teamModal, designation: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <input
              placeholder="LinkedIn URL"
              value={teamModal.linkedin || ""}
              onChange={(e) =>
                setTeamModal({ ...teamModal, linkedin: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <textarea
              required
              rows={3}
              placeholder="Short bio"
              value={teamModal.bio || ""}
              onChange={(e) =>
                setTeamModal({ ...teamModal, bio: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#F15A24] text-[#090909] font-semibold py-2.5"
            >
              Save Member
            </button>
          </form>
        )}
      </Modal>

      {/* PROJECT UPSERT MODAL */}
      <Modal
        open={Boolean(projectModal)}
        onClose={() => setProjectModal(null)}
        title="Project Editor"
      >
        {projectModal && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const ok = await mutate(
                { section: "projects", action: "upsert", item: projectModal },
                "Project saved"
              );
              if (ok) setProjectModal(null);
            }}
            className="space-y-3 text-sm"
          >
            <input
              required
              placeholder="Project Title"
              value={projectModal.title || ""}
              onChange={(e) =>
                setProjectModal({ ...projectModal, title: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <input
              required
              placeholder="Summary"
              value={projectModal.summary || ""}
              onChange={(e) =>
                setProjectModal({ ...projectModal, summary: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <textarea
              required
              rows={2}
              placeholder="Problem Statement"
              value={projectModal.problemStatement || ""}
              onChange={(e) =>
                setProjectModal({
                  ...projectModal,
                  problemStatement: e.target.value,
                })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <input
              placeholder="GitHub URL"
              value={projectModal.githubUrl || ""}
              onChange={(e) =>
                setProjectModal({ ...projectModal, githubUrl: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#F15A24] text-[#090909] font-semibold py-2.5"
            >
              Save Project
            </button>
          </form>
        )}
      </Modal>

      {/* GALLERY UPSERT MODAL */}
      <Modal
        open={Boolean(galleryModal)}
        onClose={() => setGalleryModal(null)}
        title="Gallery Media Editor"
      >
        {galleryModal && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const ok = await mutate(
                { section: "gallery", action: "upsert", item: galleryModal },
                "Gallery updated"
              );
              if (ok) setGalleryModal(null);
            }}
            className="space-y-3 text-sm"
          >
            <input
              required
              placeholder="Title"
              value={galleryModal.title || ""}
              onChange={(e) =>
                setGalleryModal({ ...galleryModal, title: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <input
              required
              placeholder="Album (e.g. CodeVerse'26)"
              value={galleryModal.album || ""}
              onChange={(e) =>
                setGalleryModal({ ...galleryModal, album: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <input
              required
              placeholder="Image URL"
              value={galleryModal.imageUrl || ""}
              onChange={(e) =>
                setGalleryModal({ ...galleryModal, imageUrl: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <textarea
              required
              rows={2}
              placeholder="Caption"
              value={galleryModal.caption || ""}
              onChange={(e) =>
                setGalleryModal({ ...galleryModal, caption: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#F15A24] text-[#090909] font-semibold py-2.5"
            >
              Save Media
            </button>
          </form>
        )}
      </Modal>

      {/* RESOURCE UPSERT MODAL */}
      <Modal
        open={Boolean(resourceModal)}
        onClose={() => setResourceModal(null)}
        title="Resource Editor"
      >
        {resourceModal && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const ok = await mutate(
                { section: "resources", action: "upsert", item: resourceModal },
                "Resource saved"
              );
              if (ok) setResourceModal(null);
            }}
            className="space-y-3 text-sm"
          >
            <input
              required
              placeholder="Title"
              value={resourceModal.title || ""}
              onChange={(e) =>
                setResourceModal({ ...resourceModal, title: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <input
              required
              placeholder="URL"
              value={resourceModal.url || ""}
              onChange={(e) =>
                setResourceModal({ ...resourceModal, url: e.target.value })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <textarea
              required
              rows={2}
              placeholder="Description"
              value={resourceModal.description || ""}
              onChange={(e) =>
                setResourceModal({
                  ...resourceModal,
                  description: e.target.value,
                })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#F15A24] text-[#090909] font-semibold py-2.5"
            >
              Save Resource
            </button>
          </form>
        )}
      </Modal>

      {/* ANNOUNCEMENT UPSERT MODAL */}
      <Modal
        open={Boolean(announcementModal)}
        onClose={() => setAnnouncementModal(null)}
        title="Announcement Editor"
      >
        {announcementModal && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const ok = await mutate(
                {
                  section: "announcements",
                  action: "upsert",
                  item: announcementModal,
                },
                "Announcement saved"
              );
              if (ok) setAnnouncementModal(null);
            }}
            className="space-y-3 text-sm"
          >
            <input
              required
              placeholder="Title"
              value={announcementModal.title || ""}
              onChange={(e) =>
                setAnnouncementModal({
                  ...announcementModal,
                  title: e.target.value,
                })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <textarea
              required
              rows={3}
              placeholder="Body"
              value={announcementModal.body || ""}
              onChange={(e) =>
                setAnnouncementModal({
                  ...announcementModal,
                  body: e.target.value,
                })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#F15A24] text-[#090909] font-semibold py-2.5"
            >
              Publish Announcement
            </button>
          </form>
        )}
      </Modal>

      {/* ACHIEVEMENT UPSERT MODAL */}
      <Modal
        open={Boolean(achievementModal)}
        onClose={() => setAchievementModal(null)}
        title="Achievement Editor"
      >
        {achievementModal && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const ok = await mutate(
                {
                  section: "achievements",
                  action: "upsert",
                  item: achievementModal,
                },
                "Achievement saved"
              );
              if (ok) setAchievementModal(null);
            }}
            className="space-y-3 text-sm"
          >
            <input
              required
              placeholder="Title"
              value={achievementModal.title || ""}
              onChange={(e) =>
                setAchievementModal({
                  ...achievementModal,
                  title: e.target.value,
                })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <input
              placeholder="Metric / Highlight"
              value={achievementModal.metric || ""}
              onChange={(e) =>
                setAchievementModal({
                  ...achievementModal,
                  metric: e.target.value,
                })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <textarea
              required
              rows={2}
              placeholder="Description"
              value={achievementModal.description || ""}
              onChange={(e) =>
                setAchievementModal({
                  ...achievementModal,
                  description: e.target.value,
                })
              }
              className="w-full rounded-xl bg-[#090909] border border-white/10 px-3 py-2"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#F15A24] text-[#090909] font-semibold py-2.5"
            >
              Save Achievement
            </button>
          </form>
        )}
      </Modal>
    </div>
  );
}
