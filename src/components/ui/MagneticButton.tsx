"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface MagneticBaseProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

interface MagneticLinkProps extends MagneticBaseProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
}

interface MagneticActionProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
}

function useMagnetic(strength = 0.25) {
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? "transform 350ms cubic-bezier(0.22, 1, 0.36, 1)"
        : "transform 80ms linear",
  };

  return { ref, handleMove, handleLeave, style };
}

export function MagneticLink({
  href,
  external,
  children,
  className,
  strength = 0.22,
  onClick,
}: MagneticLinkProps) {
  const { ref, handleMove, handleLeave, style } = useMagnetic(strength);

  if (external) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={onClick}
        style={style}
        className={cn(
          "inline-flex items-center justify-center gap-2 select-none cursor-pointer",
          className
        )}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      ref={ref as React.RefObject<HTMLAnchorElement>}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={style}
      className={cn(
        "inline-flex items-center justify-center gap-2 select-none cursor-pointer",
        className
      )}
    >
      {children}
    </Link>
  );
}

export function MagneticButton({
  children,
  className,
  strength = 0.22,
  type = "button",
  ...props
}: MagneticActionProps) {
  const { ref, handleMove, handleLeave, style } = useMagnetic(strength);

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={cn(
        "inline-flex items-center justify-center gap-2 select-none cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
