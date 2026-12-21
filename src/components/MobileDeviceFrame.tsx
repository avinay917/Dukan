"use client";

import React from "react";
import { Battery, Signal, Wifi } from "lucide-react";

export function MobileDeviceFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh w-full bg-[#DFDAD0] sm:flex sm:items-center sm:justify-center sm:p-4">
      {/* Outer Titanium Phone Bezel on Desktop, Fullscreen on Mobile */}
      <div className="w-full sm:w-[412px] sm:rounded-[48px] sm:bg-zinc-900 sm:p-[11px] sm:shadow-[0_28px_70px_-15px_rgba(0,0,0,0.45)] sm:ring-1 sm:ring-white/15">
        {/* Inner Phone Screen */}
        <div className="relative flex min-h-dvh sm:min-h-0 sm:h-[820px] sm:max-h-[92dvh] w-full flex-col overflow-hidden bg-[#FAF8F5] sm:rounded-[38px]">
          {/* Native Status Bar + Dynamic Island (Desktop Preview) */}
          <div className="hidden sm:flex items-center justify-between bg-[#FAF8F5] px-6 pt-2.5 pb-1.5 text-[11px] font-bold text-zinc-900 shrink-0 select-none z-40">
            <span className="w-10">9:41</span>
            <div className="h-[22px] w-24 rounded-full bg-zinc-950 shadow-inner" />
            <div className="flex items-center gap-1.5 w-12 justify-end text-zinc-900">
              <Signal className="h-3 w-3" />
              <Wifi className="h-3 w-3" />
              <Battery className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* App Viewport */}
          {children}

          {/* Native Home Indicator (Desktop Preview) */}
          <div className="hidden sm:flex justify-center bg-white pb-2 pt-1 shrink-0">
            <div className="h-1 w-28 rounded-full bg-zinc-300" />
          </div>
        </div>
      </div>
    </div>
  );
}
