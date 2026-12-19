"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, ArrowUpRight, ShieldCheck } from "lucide-react";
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
    const onScroll = () => setScrolled(window.scrollY > 20);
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

  if (pathname?.startsWith("/admin")) {
    return (
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    );
  }

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[#090909]/88 backdrop-blur-xl border-b border-white/10 py-2.5"
            : "bg-gradient-to-b from-[#090909]/90 via-[#090909]/55 to-transparent py-3.5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary navigation"
            className="flex items-center justify-between gap-3"
          >
            {/* Brand */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group shrink-0"
              aria-label="CSA VIT Pune Home"
            >
              <span className="w-8 h-8 rounded-full bg-black border border-white/15 flex items-center justify-center group-hover:border-[#F15A24] transition-colors">
                <CSALogoMark size={19} />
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

            {/* Desktop Links (lg+) */}
            <div className="hidden lg:flex items-center gap-1 rounded-full bg-[#14161A]/80 border border-white/10 px-1.5 py-1">
              {NAV_LINKS.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname?.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "px-2.5 lg:px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap",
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

            {/* Right Utility Actions (Desktop lg+) */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Search with Command Palette"
                className="rounded-full bg-[#14161A]/90 border border-white/10 px-3 py-1.5 text-xs text-[#92949A] hover:text-[#F4F1EC] hover:border-[#F15A24]/45 transition-colors flex items-center gap-1.5"
              >
                <Search className="w-3.5 h-3.5 text-[#F15A24]" />
                <span className="hidden lg:inline">Search</span>
                <kbd className="font-tech text-[10px] px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[#F4F1EC]/75">
                  ⌘K
                </kbd>
              </button>

              <MagneticLink
                href="/contact"
                className="rounded-full bg-[#F15A24] hover:bg-[#ff6e3a] text-[#090909] font-semibold text-xs px-3.5 lg:px-4 py-1.5 transition-colors"
              >
                <span>Contact</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </MagneticLink>

              <Link
                href="/admin"
                className="rounded-full bg-[#14161A]/90 border border-white/10 px-3 py-1.5 text-xs text-[#F4F1EC]/80 hover:text-[#F15A24] hover:border-[#F15A24]/40 transition-colors flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#F15A24]" />
                <span className="hidden xl:inline">Admin</span>
              </Link>
            </div>

            {/* Tablet & Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#F15A24] text-[#090909] font-semibold text-xs px-3.5 py-1.5"
              >
                <span>Contact</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command search"
                className="p-2 rounded-full bg-[#14161A] border border-white/10 text-[#F4F1EC]"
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
        </div>
      </header>

      {/* Compact Full-Screen Mobile Menu (fits cleanly within 844px) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#090909]/98 backdrop-blur-2xl pt-20 pb-6 px-5 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div>
              <p className="font-tech text-[10px] uppercase tracking-[0.22em] text-[#92949A] mb-2">
                Navigation · CSA VIT Pune
              </p>
              <div className="divide-y divide-white/10">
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
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.02 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center justify-between py-2.5 font-display text-lg font-semibold tracking-tight",
                          active ? "text-[#F15A24]" : "text-[#F4F1EC]"
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-4 h-4 text-[#F15A24]" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 space-y-2.5">
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-xl border border-white/15 bg-[#17191D] px-4 py-2.5 text-xs font-medium text-[#F4F1EC] flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-[#F15A24]" />
                <span>Admin Operations Portal</span>
              </Link>
              <p className="text-[11px] text-[#92949A] text-center font-tech">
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
