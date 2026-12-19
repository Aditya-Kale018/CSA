"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import {
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
  GitHubIcon,
} from "@/components/ui/SocialIcons";
import { CSALogoMark } from "@/components/brand/CSALogoMark";
import { MagneticLink } from "@/components/ui/MagneticButton";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="relative bg-[#F15A24] text-[#090909] overflow-hidden border-t border-black/15">
      {/* Subtle Swiss Grid Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #090909 1px, transparent 1px), linear-gradient(to bottom, #090909 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-black/15">
          {/* Brand Summary */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-3 rounded-full bg-[#090909] text-[#F4F1EC] px-4 py-2">
              <CSALogoMark size={24} />
              <span className="font-display font-bold text-sm tracking-tight">
                Computer Student Association
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.05]">
              Turning Concepts <br />
              <span className="font-editorial italic font-normal">
                into Reality.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#090909]/80 max-w-md leading-relaxed">
              Student-driven technical association at Vishwakarma Institute of
              Technology, Pune — uniting thinkers, developers, and innovators
              across coding, engineering, and peer mentorship.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <MagneticLink
                href="/events"
                className="rounded-full bg-[#090909] text-[#F4F1EC] hover:bg-[#17191D] px-5 py-2.5 text-xs font-semibold transition-colors"
              >
                <span>Explore Events</span>
                <ArrowUpRight className="w-4 h-4 text-[#F15A24]" />
              </MagneticLink>
              <MagneticLink
                href="/contact"
                className="rounded-full border border-[#090909]/35 bg-[#F4F1EC]/35 hover:bg-[#F4F1EC] text-[#090909] px-5 py-2.5 text-xs font-semibold transition-colors"
              >
                <span>Contact Us</span>
              </MagneticLink>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#090909]/65 font-semibold">
                Explore
              </p>
              <ul className="space-y-2 text-sm font-medium">
                <li>
                  <Link href="/about" className="hover:underline">
                    About CSA
                  </Link>
                </li>
                <li>
                  <Link href="/domains" className="hover:underline">
                    Domains
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="hover:underline">
                    Team Roster
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:underline">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/achievements" className="hover:underline">
                    Achievements
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#090909]/65 font-semibold">
                Programs
              </p>
              <ul className="space-y-2 text-sm font-medium">
                <li>
                  <Link href="/events" className="hover:underline">
                    All Events
                  </Link>
                </li>
                <li>
                  <Link href="/events/codeverse-26" className="hover:underline">
                    CodeVerse&apos;26
                  </Link>
                </li>
                <li>
                  <Link href="/events/cyber-shield" className="hover:underline">
                    Cyber Shield
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:underline">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="hover:underline">
                    Resources
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#090909]/65 font-semibold">
                Info & Legal
              </p>
              <ul className="space-y-2 text-sm font-medium">
                <li>
                  <Link href="/faq" className="hover:underline">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:underline">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:underline">
                    Terms of Use
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Campus Card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-[#F4F1EC] text-[#090909] p-5 shadow-xl border border-black/10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#F15A24] font-semibold">
                  Campus Desk
                </span>
                <span className="w-2 h-2 rounded-full bg-[#F15A24]" />
              </div>
              <p className="text-xs leading-relaxed text-[#090909]/80">
                Department of Computer Engineering, Vishwakarma Institute of
                Technology (VIT), Bibwewadi, Pune 411037, Maharashtra.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href="https://www.instagram.com/vitpune_csa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CSA Instagram"
                  className="p-2 rounded-lg bg-[#090909] text-[#F4F1EC] hover:bg-[#F15A24] hover:text-[#090909] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://in.linkedin.com/company/csa-vit-pune"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CSA LinkedIn"
                  className="p-2 rounded-lg bg-[#090909] text-[#F4F1EC] hover:bg-[#F15A24] hover:text-[#090909] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.youtube.com/@CSA_vitpune"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CSA YouTube"
                  className="p-2 rounded-lg bg-[#090909] text-[#F4F1EC] hover:bg-[#F15A24] hover:text-[#090909] transition-colors"
                >
                  <YouTubeIcon className="w-4 h-4" />
                </a>
              </div>
              <Link
                href="/admin"
                className="block text-center rounded-lg border border-black/15 py-2 text-xs font-semibold hover:bg-[#090909] hover:text-[#F4F1EC] transition-colors"
              >
                Committee Admin Portal →
              </Link>
            </div>
          </div>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <p className="font-display font-bold tracking-tighter text-4xl sm:text-6xl lg:text-7xl leading-none text-[#090909]/25 select-none">
            CSA · VIT PUNE
          </p>
          <div className="flex flex-col sm:items-end gap-2">
            <div className="text-xs font-semibold text-[#090909] flex items-center gap-2">
              <span>Website made by - Aditya Kale</span>
              <a
                href={
                  process.env.NEXT_PUBLIC_AUTHOR_GITHUB_URL ||
                  "https://github.com/Aditya-Kale018"
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aditya Kale GitHub"
                title="Aditya Kale on GitHub"
                className="inline-flex items-center justify-center p-1.5 rounded-lg bg-[#090909] text-[#F4F1EC] hover:bg-[#17191D] transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
            </div>
            <div className="text-xs font-medium text-[#090909]/80 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>© 2026 Computer Student Association</span>
              <span>·</span>
              <span>VIT Pune</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
