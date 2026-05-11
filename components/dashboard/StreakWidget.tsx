"use client";

import { Flame } from "lucide-react";

interface StreakWidgetProps {
  streak: number;
}

export function StreakWidget({ streak }: StreakWidgetProps) {
  const isActive = streak > 0;

  return (
    <div
      className={`flex items-center gap-2 px-4 py-2 rounded-2xl border transition-all ${
        isActive
          ? "bg-orange-50 border-orange-200 dark:bg-orange-950/30 dark:border-orange-800/50"
          : "bg-brand-50/50 border-brand-100"
      }`}
    >
      <Flame
        className={`w-4 h-4 shrink-0 transition-colors ${
          streak >= 7
            ? "text-orange-500 fill-orange-500"
            : streak >= 3
            ? "text-orange-400"
            : streak >= 1
            ? "text-orange-300"
            : "text-brand-900/20"
        }`}
      />
      <div>
        <p
          className={`text-lg font-black leading-none tabular-nums ${
            isActive ? "text-orange-600" : "text-brand-900/30"
          }`}
        >
          {streak}
        </p>
        <p className="text-[9px] font-bold uppercase tracking-widest text-brand-900/40 leading-none mt-0.5">
          {streak === 1 ? "day streak" : "day streak"}
        </p>
      </div>
    </div>
  );
}
