"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { PrescribedProblem } from "@/hooks/use-dashboard";
import type { TrackerValue } from "@/hooks/use-dashboard";
import { TRACKERS } from "@/lib/trackers";
import { TrackerCard } from "./TrackerCard";
import { CompletionRing } from "./CompletionRing";

// Category color/label mapping
const CATEGORY_META: Record<string, { label: string; color: string; bg: string }> = {
  mental:       { label: "Mental Health",     color: "text-purple-600",  bg: "bg-purple-50 border-purple-200" },
  physical:     { label: "Physical Health",   color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200" },
  finance:      { label: "Wealth & Finance",  color: "text-amber-600",   bg: "bg-amber-50 border-amber-200" },
  career:       { label: "Work & Career",     color: "text-blue-600",    bg: "bg-blue-50 border-blue-200" },
  productivity: { label: "Productivity",      color: "text-cyan-600",    bg: "bg-cyan-50 border-cyan-200" },
  social:       { label: "Relationships",     color: "text-rose-600",    bg: "bg-rose-50 border-rose-200" },
  learning:     { label: "Learning",          color: "text-indigo-600",  bg: "bg-indigo-50 border-indigo-200" },
  lifestyle:    { label: "Lifestyle",         color: "text-teal-600",    bg: "bg-teal-50 border-teal-200" },
  home:         { label: "Home & Env",        color: "text-orange-600",  bg: "bg-orange-50 border-orange-200" },
  growth:       { label: "Personal Growth",   color: "text-pink-600",    bg: "bg-pink-50 border-pink-200" },
  spirituality: { label: "Spirituality",      color: "text-violet-600",  bg: "bg-violet-50 border-violet-200" },
};

interface ProblemPanelProps {
  problem: PrescribedProblem;
  index: number;
  todayLogs: Record<string, TrackerValue>;
  onUpdateLog: (trackerId: string, value: TrackerValue) => void;
  defaultOpen?: boolean;
}

export function ProblemPanel({
  problem,
  index,
  todayLogs,
  onUpdateLog,
  defaultOpen = false,
}: ProblemPanelProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const meta = CATEGORY_META[problem.category] ?? {
    label: problem.category,
    color: "text-brand-900",
    bg: "bg-brand-50 border-brand-100",
  };

  // Count how many of this problem's trackers have been logged today
  const completedCount = problem.trackerIds.filter(id => todayLogs[id] !== undefined).length;
  const totalCount = problem.trackerIds.length;
  const isFullyDone = completedCount === totalCount;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      className={`rounded-3xl border-2 overflow-hidden transition-all duration-300 ${
        isFullyDone
          ? "border-primary/40 bg-primary/5"
          : "border-brand-100 bg-background hover:border-brand-200"
      }`}
    >
      {/* Panel Header — always visible */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-4 flex-1 min-w-0">
          {/* Completion ring */}
          <CompletionRing
            completed={completedCount}
            total={totalCount}
            size={44}
            strokeWidth={4}
            className="shrink-0"
          />

          <div className="flex-1 min-w-0">
            {/* Category chip */}
            <span
              className={`inline-block text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border mb-1.5 ${meta.bg} ${meta.color}`}
            >
              {meta.label}
            </span>
            {/* Problem statement */}
            <p
              className={`font-extrabold text-sm sm:text-base leading-snug tracking-tight truncate transition-colors ${
                isFullyDone ? "text-primary line-through decoration-2 decoration-primary/50" : "text-foreground"
              }`}
            >
              {problem.text}
            </p>
          </div>
        </div>

        {/* Expand chevron */}
        <div className="flex items-center gap-3 shrink-0">
          {isFullyDone && (
            <span className="text-[9px] font-black uppercase tracking-widest text-primary bg-primary/15 border border-primary/20 px-2 py-0.5 rounded-full hidden sm:block">
              Done ✓
            </span>
          )}
          <div
            className={`w-8 h-8 rounded-full border border-brand-100 flex items-center justify-center transition-all duration-300 group-hover:bg-brand-50 ${
              isOpen ? "rotate-180 bg-brand-50" : "rotate-0"
            }`}
          >
            <ChevronDown className="w-4 h-4 text-brand-900/50" />
          </div>
        </div>
      </button>

      {/* Tracker Cards — collapsible */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-5 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-brand-100/60 pt-4">
              {problem.trackerIds.map(trackerId => {
                const tracker = TRACKERS[trackerId as keyof typeof TRACKERS];
                if (!tracker) return null;
                return (
                  <TrackerCard
                    key={trackerId}
                    id={trackerId}
                    title={tracker.title}
                    description={tracker.description}
                    value={todayLogs[trackerId]}
                    onUpdate={val => onUpdateLog(trackerId, val)}
                  />
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
