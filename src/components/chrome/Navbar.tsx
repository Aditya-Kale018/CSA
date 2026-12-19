"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CSALogoMark } from "@/components/brand/CSALogoMark";
import { CommandPalette } from "@/components/chrome/CommandPalette";
import { MagneticLink } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/domains", label: "Domains" },
  { href: "/team", label: "Team" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/resources", label: "Resources" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Hide public navbar on admin routes (admin has its own dedicated sidebar header)
  if (pathname?.startsWith("/admin")) {
    return (
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    );
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Primary Floating Glass Pill */}
          <nav
            aria-label="Primary navigation"
            className={cn(
              "pointer-events-auto flex items-center justify-between lg:justify-start gap-2 sm:gap-5 px-3.5 sm:px-4 py-2 rounded-full transition-all duration-300 w-full lg:w-auto",
              scrolled
                ? "glass-panel shadow-[0_18px_48px_rgba(0,0,0,0.65)] border-white/15"
                : "bg-[#111317]/65 backdrop-blur-md border border-white/10"
            )}
          >
            <Link
              href="/"
              className="flex items-center gap-2.5 pr-2 group"
              aria-label="CSA VIT Pune Home"
            >
              <span className="w-8 h-8 rounded-full bg-black/90 border border-white/10 flex items-center justify-center group-hover:border-[#F15A24]/70 transition-colors">
                <CSALogoMark size={20} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display font-bold text-sm tracking-tight text-[#F4F1EC]">
                  CSA
                </span>
                <span className="font-tech text-[9px] uppercase tracking-[0.18em] text-[#92949A]">
                  VIT PUNE
                </span>
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname?.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                      active
                        ? "bg-[#F15A24] text-[#090909] font-semibold"
                        : "text-[#F4F1EC]/80 hover:text-[#F4F1EC] hover:bg-white/5"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command search"
                className="p-2 rounded-full border border-white/10 text-[#F4F1EC] hover:border-[#F15A24]/60"
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="p-2 rounded-full bg-[#F15A24] text-[#090909] font-semibold"
              >
                {mobileOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </nav>

          {/* Detached Right Utility & CTA Cluster (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search with Command Palette"
              className="glass-panel rounded-full px-3.5 py-2 text-xs text-[#92949A] hover:text-[#F4F1EC] hover:border-[#F15A24]/45 transition-colors flex items-center gap-2"
            >
              <Search className="w-3.5 h-3.5 text-[#F15A24]" />
              <span>Search</span>
              <kbd className="font-tech text-[10px] px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[#F4F1EC]/70">
                ⌘K
              </kbd>
            </button>

            <MagneticLink
              href="/contact"
              className="rounded-full bg-[#F15A24] hover:bg-[#ff6e3a] text-[#090909] font-semibold text-xs px-4 py-2 transition-colors shadow-[0_0_24px_rgba(241,90,36,0.35)]"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </MagneticLink>

            <Link
              href="/admin"
              className="glass-panel rounded-full px-3.5 py-2 text-xs text-[#F4F1EC]/80 hover:text-[#F15A24] hover:border-[#F15A24]/40 transition-colors flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#F15A24]" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Responsive Full-Screen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#090909]/98 backdrop-blur-2xl pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div className="space-y-1">
              <p className="font-tech text-[11px] uppercase tracking-[0.22em] text-[#92949A] mb-4">
                Navigation · CSA VIT Pune
              </p>
              {[
                { href: "/", label: "Home" },
                ...NAV_LINKS,
                { href: "/achievements", label: "Achievements" },
                { href: "/contact", label: "Contact" },
                { href: "/faq", label: "FAQ" },
              ].map((item, index) => {
                const active = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-2.5 border-b border-white/10 font-display text-2xl font-semibold tracking-tight",
                        active ? "text-[#F15A24]" : "text-[#F4F1EC]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-5 h-5 text-[#F15A24]" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-6 space-y-3">
              <Link
                href="/admin"
                className="w-full rounded-xl border border-white/15 bg-[#17191D] px-4 py-3 text-sm font-medium text-[#F4F1EC] flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-[#F15A24]" />
                <span>Admin Operations Portal</span>
              </Link>
              <p className="text-xs text-[#92949A] text-center font-tech">
                Computer Student Association · VIT Pune
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </>
  );
}
