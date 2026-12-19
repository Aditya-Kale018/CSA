"use client";

import React from "react";
import { cn } from "@/lib/utils";

export const CSA_BLADE_POLYGONS = [
  "36.27,2.36 70.82,21.67 71.46,33.26 42.92,17.38 36.27,13.95 5.79,31.55 15.67,14.59",
  "43.56,2.36 63.3,2.36 84.33,14.38 84.33,54.29 74.46,59.87 74.46,20.39",
  "36.7,17.6 46.78,23.18 12.45,43.56 12.88,76.39 12.66,78.97 2.79,62.02 2.36,37.77",
  "87.34,21.03 97.42,37.98 97.64,62.45 63.95,81.97 61.37,81.55 53.22,76.61 87.77,56.22",
  "25.75,39.48 26.18,78.97 57.08,96.78 47.42,97.0 37.12,97.0 16.31,84.98 16.09,45.49",
  "29.4,66.09 63.52,85.62 94.64,67.81 89.48,77.25 84.55,85.41 63.52,97.21 29.83,77.9",
] as const;

interface CSALogoMarkProps {
  className?: string;
  size?: number;
  variant?: "vector" | "image";
  animated?: boolean;
  label?: string;
}

export function CSALogoMark({
  className,
  size = 40,
  variant = "vector",
  animated = false,
  label = "CSA VIT Pune Geometric Mark",
}: CSALogoMarkProps) {
  if (variant === "image") {
    return (
      <img
        src="/images/csa-mark.png"
        alt={label}
        width={size}
        height={size}
        className={cn("object-contain select-none", className)}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      role="img"
      aria-label={label}
      className={cn("select-none shrink-0", className)}
    >
      {CSA_BLADE_POLYGONS.map((points, index) => (
        <polygon
          key={index}
          points={points}
          fill="#F15A24"
          className={cn(
            animated && "transition-transform duration-500 ease-out"
          )}
        />
      ))}
    </svg>
  );
}
