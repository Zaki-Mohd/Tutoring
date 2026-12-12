"use client";

import React from "react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <span className="rounded-lg bg-[#C6F932] px-3 py-1 font-mono text-xs font-bold text-[#141517]">
        Something went wrong
      </span>
      <h1 className="mt-4 font-heading text-3xl font-extrabold text-[#141517] dark:text-[#F5F7F2]">
        Unable to load this view
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#52565E] dark:text-[#A1A6B0]">
        Please try refreshing the page. If the issue persists, you can reach us
        directly via WhatsApp.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 rounded-xl bg-[#141517] px-5 py-2.5 text-sm font-bold text-[#C6F932] hover:bg-[#272A30] dark:bg-[#C6F932] dark:text-[#141517]"
      >
        Try again
      </button>
    </div>
  );
}
