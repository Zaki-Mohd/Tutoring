"use client";

import React from "react";

interface SurfaceCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SurfaceCard({ children, className = "" }: SurfaceCardProps) {
  return (
    <div
      className={`rounded-2xl border border-[#141517]/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#141517]/30 hover:shadow-md dark:border-white/10 dark:bg-[#16181C] dark:hover:border-[#C6F932]/45 ${className}`}
    >
      {children}
    </div>
  );
}
