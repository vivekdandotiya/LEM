"use client";

import React, { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Application Error]", error);
  }, [error]);

  return (
    <div className="min-h-screen pt-36 pb-24 bg-[#0B0B0B] text-white flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center flex flex-col items-center gap-6 p-8 rounded-[20px] bg-[#171717] border border-white/[0.09] shadow-[0_20px_60px_rgba(0,0,0,0.40)]">
        <span className="text-xs font-grotesk tracking-[0.2em] uppercase text-[#C8FF32] font-semibold">
          System Notice
        </span>

        <h1 className="text-3xl font-display font-extrabold text-white leading-tight">
          Temporary Interruption
        </h1>

        <p className="text-sm text-[#A1A1A1] leading-relaxed">
          An unexpected interface exception occurred while rendering this view. Our engineering team has received the diagnostic trace.
        </p>

        <div className="flex items-center gap-3 pt-2">
          <Button variant="primary" size="md" onClick={() => reset()}>
            Attempt Recovery
          </Button>
          <Button href="/" variant="secondary" size="md">
            Return Home
          </Button>
        </div>
      </div>
    </div>
  );
}
