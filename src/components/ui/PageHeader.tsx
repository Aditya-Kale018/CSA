import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  rightSlot?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  accentWord,
  description,
  breadcrumbs,
  rightSlot,
}: PageHeaderProps) {
  return (
    <section className="relative pt-24 pb-10 sm:pt-28 sm:pb-12 bg-[#090909] swiss-grid-bg border-b border-white/10 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 aurora-glow pointer-events-none"
      />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-tech text-[#92949A]"
          >
            <Link href="/" className="hover:text-[#F4F1EC] transition-colors">
              Home
            </Link>
            {breadcrumbs.map((bc, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3.5 h-3.5 text-[#F15A24]" />
                {bc.href ? (
                  <Link
                    href={bc.href}
                    className="hover:text-[#F4F1EC] transition-colors"
                  >
                    {bc.label}
                  </Link>
                ) : (
                  <span className="text-[#F4F1EC]">{bc.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F15A24]/35 bg-[#F15A24]/10 px-3 py-1 font-tech text-[10px] uppercase tracking-[0.2em] text-[#F15A24]">
              {eyebrow}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.04] text-[#F4F1EC]">
              {title}{" "}
              {accentWord && (
                <span className="font-editorial italic font-normal text-[#F15A24]">
                  {accentWord}
                </span>
              )}
            </h1>
            <p className="text-sm sm:text-base text-[#92949A] leading-relaxed max-w-2xl">
              {description}
            </p>
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
}
