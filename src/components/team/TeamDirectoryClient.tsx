"use client";

import React, { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import type { TeamMember, TeamVertical } from "@/lib/types";
import { Modal } from "@/components/ui/Modal";
import {
  LinkedInIcon,
  GitHubIcon,
  InstagramIcon,
} from "@/components/ui/SocialIcons";
import { getInitials } from "@/lib/initials";
import { cn } from "@/lib/utils";

const VERTICALS: Array<{ value: "all" | TeamVertical; label: string }> = [
  { value: "all", label: "All Roster" },
  { value: "faculty", label: "Faculty" },
  { value: "leadership", label: "Leadership" },
  { value: "core", label: "Core Committee" },
  { value: "technical", label: "Technical" },
  { value: "operations", label: "Operations" },
  { value: "creative", label: "Creative" },
];

export function TeamDirectoryClient({ team }: { team: TeamMember[] }) {
  const [vertical, setVertical] = useState<"all" | TeamVertical>("all");
  const [selected, setSelected] = useState<TeamMember | null>(null);

  const faculty = useMemo(
    () => team.filter((m) => m.vertical === "faculty"),
    [team]
  );

  const filtered = useMemo(() => {
    if (vertical === "all") return team.filter((m) => m.vertical !== "faculty");
    return team.filter((m) => m.vertical === vertical);
  }, [team, vertical]);

  return (
    <div className="space-y-12">
      {/* Faculty Advisors Spotlight Strip */}
      {(vertical === "all" || vertical === "faculty") && faculty.length > 0 && (
        <div className="space-y-4">
          <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
            Faculty Mentorship
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faculty.map((member) => (
              <div
                key={member.id}
                className="rounded-3xl bg-[#14161A] border border-[#F15A24]/30 p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-5"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#F15A24] text-[#090909] font-display font-bold text-lg flex items-center justify-center shrink-0">
                  {getInitials(member.name)}
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-tech text-[10px] uppercase tracking-wider text-[#F15A24]">
                      {member.role}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F4F1EC]">
                    {member.name}
                  </h3>
                  <p className="text-xs text-[#A8AAB2]">{member.designation}</p>
                  <p className="text-sm text-[#92949A] leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Student Committee Filter Pills */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
            Core Committee 2025–26
          </p>
          <div className="flex flex-wrap gap-2">
            {VERTICALS.filter(
              (v) =>
                v.value === "all" ||
                (v.value !== "faculty" &&
                  team.some((m) => m.vertical === v.value))
            ).map((v) => {
              const count =
                v.value === "all"
                  ? team.filter((m) => m.vertical !== "faculty").length
                  : team.filter((m) => m.vertical === v.value).length;
              return (
                <button
                  key={v.value}
                  type="button"
                  onClick={() => setVertical(v.value)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-medium border transition-colors",
                    vertical === v.value
                      ? "bg-[#F15A24] text-[#090909] border-[#F15A24] font-semibold"
                      : "bg-[#14161A] text-[#92949A] border-white/10 hover:text-[#F4F1EC]"
                  )}
                >
                  {v.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Core Committee Grid */}
        {vertical !== "faculty" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((member) => {
              const isPresident = member.role.toLowerCase() === "president";
              return (
                <div
                  key={member.id}
                  className={cn(
                    "rounded-3xl p-6 flex flex-col justify-between transition-all border",
                    isPresident
                      ? "bg-gradient-to-br from-[#28150E] via-[#17191D] to-[#14161A] border-[#F15A24] shadow-[0_0_40px_rgba(241,90,36,0.2)]"
                      : "bg-[#14161A] border-white/10 hover:border-[#F15A24]/55"
                  )}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      {member.avatarUrl ? (
                        <img
                          src={member.avatarUrl}
                          alt={member.name}
                          className="w-12 h-12 rounded-2xl object-cover border border-white/15"
                        />
                      ) : (
                        <div
                          className={cn(
                            "w-12 h-12 rounded-2xl flex items-center justify-center font-display font-bold text-base",
                            isPresident
                              ? "bg-[#F15A24] text-[#090909] shadow-lg"
                              : "bg-[#090909] border border-white/15 text-[#F15A24]"
                          )}
                        >
                          {getInitials(member.name)}
                        </div>
                      )}

                      <span
                        className={cn(
                          "font-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border",
                          isPresident
                            ? "bg-[#F15A24] text-[#090909] border-[#F15A24] font-bold"
                            : "bg-[#F15A24]/15 text-[#F15A24] border-[#F15A24]/35"
                        )}
                      >
                        {isPresident ? "★ President" : member.role}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold text-[#F4F1EC]">
                        {member.name}
                      </h3>
                      <p className="text-xs text-[#F15A24] font-medium mt-0.5">
                        {member.designation}
                      </p>
                      <p className="text-[11px] font-tech text-[#92949A] mt-1">
                        {member.yearBranch}
                      </p>
                    </div>

                    <p className="text-sm text-[#92949A] leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} LinkedIn`}
                          className="p-2 rounded-lg bg-[#090909] border border-white/10 text-[#92949A] hover:text-[#F15A24]"
                        >
                          <LinkedInIcon className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.github && (
                        <a
                          href={member.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} GitHub`}
                          className="p-2 rounded-lg bg-[#090909] border border-white/10 text-[#92949A] hover:text-[#F15A24]"
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.instagram && (
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} Instagram`}
                          className="p-2 rounded-lg bg-[#090909] border border-white/10 text-[#92949A] hover:text-[#F15A24]"
                        >
                          <InstagramIcon className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelected(member)}
                      className="text-xs font-semibold text-[#F4F1EC] hover:text-[#F15A24] inline-flex items-center gap-1"
                    >
                      Profile <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name || ""}
        subtitle={selected?.designation}
      >
        {selected && (
          <div className="space-y-5 text-sm">
            <div className="flex flex-wrap gap-2">
              <span className="font-tech text-xs px-3 py-1 rounded-full bg-[#F15A24]/15 text-[#F15A24] border border-[#F15A24]/35">
                {selected.role}
              </span>
              <span className="font-tech text-xs px-3 py-1 rounded-full bg-white/5 text-[#92949A] border border-white/10">
                {selected.yearBranch}
              </span>
            </div>
            <p className="text-[#F4F1EC]/90 leading-relaxed">{selected.bio}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              {selected.linkedin && (
                <a
                  href={selected.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[#090909] border border-white/10 px-4 py-2 text-xs font-semibold text-[#F4F1EC] hover:border-[#F15A24]"
                >
                  LinkedIn Profile ↗
                </a>
              )}
              {selected.instagram && (
                <a
                  href={selected.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[#090909] border border-white/10 px-4 py-2 text-xs font-semibold text-[#F4F1EC] hover:border-[#F15A24]"
                >
                  Instagram ↗
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
