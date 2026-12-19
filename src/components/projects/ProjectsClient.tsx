"use client";

import React, { useMemo, useState } from "react";
import { ExternalLink, Layers } from "lucide-react";
import type { ProjectItem } from "@/lib/types";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

export function ProjectsClient({ projects }: { projects: ProjectItem[] }) {
  const [domain, setDomain] = useState("All");
  const domains = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.domain)))],
    [projects]
  );

  const filtered = useMemo(() => {
    if (domain === "All") return projects;
    return projects.filter((p) => p.domain === domain);
  }, [projects, domain]);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-2">
        {domains.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDomain(d)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-medium border transition-colors",
              domain === d
                ? "bg-[#F15A24] text-[#090909] border-[#F15A24] font-semibold"
                : "bg-[#14161A] text-[#92949A] border-white/10 hover:text-[#F4F1EC]"
            )}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((proj) => (
          <article
            key={proj.id}
            className="hud-corners rounded-3xl bg-[#14161A] border border-white/10 p-7 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-tech text-[11px] uppercase tracking-wider text-[#F15A24]">
                  <Layers className="w-3.5 h-3.5" />
                  {proj.domain}
                </span>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-[#F4F1EC]">
                  {proj.title}
                </h2>
                <p className="text-sm text-[#A8AAB2] mt-2 leading-relaxed">
                  {proj.summary}
                </p>
              </div>

              <div className="border-l-2 border-[#F15A24]/50 pl-4 space-y-1">
                <p className="font-tech text-[10px] uppercase tracking-wider text-[#92949A]">
                  Problem Statement
                </p>
                <p className="text-xs text-[#92949A] leading-relaxed">
                  {proj.problemStatement}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {proj.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-tech text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#F4F1EC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#92949A]">
                {proj.contributors.join(", ")}
              </span>
              <div className="flex items-center gap-4">
                {proj.githubUrl ? (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F1EC] hover:text-[#F15A24]"
                  >
                    <GitHubIcon className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                ) : (
                  <span className="font-tech text-[10px] uppercase tracking-wider text-[#92949A]">
                    Campus Build
                  </span>
                )}
                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F15A24] hover:underline"
                  >
                    Live Demo <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
