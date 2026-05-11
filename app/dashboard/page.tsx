"use client";

import { useDashboard } from "@/hooks/use-dashboard";
import { TRACKERS } from "@/lib/trackers";
import { TrackerCard } from "@/components/dashboard/TrackerCard";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ProblemPanel } from "@/components/dashboard/ProblemPanel";
import { CompletionRing } from "@/components/dashboard/CompletionRing";
import { StreakWidget } from "@/components/dashboard/StreakWidget";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutGrid, Zap, Sparkles, ListChecks } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { CategoryId } from "@/lib/core-data";

const CATEGORY_LABELS: Partial<Record<CategoryId, string>> = {
  mental:       "Mental",
  physical:     "Physical",
  finance:      "Finance",
  career:       "Career",
  productivity: "Productivity",
  social:       "Social",
  learning:     "Learning",
  lifestyle:    "Lifestyle",
  home:         "Home",
  growth:       "Growth",
  spirituality: "Spirit",
};

type DashTab = "problems" | "all";

export default function Dashboard() {
  const { prescription, logs, updateLog, loading, getStreak } = useDashboard();
  const today = new Date().toISOString().split("T")[0];
  const [activeTab, setActiveTab] = useState<DashTab>("problems");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<CategoryId | "all">("all");

  // ── All Trackers tab data ─────────────────────────────────────────────────
  const activeTrackers = useMemo(() => {
    if (!prescription) return [];
    return prescription.trackerIds
      .map(id => {
        const tracker = TRACKERS[id as keyof typeof TRACKERS];
        return tracker ? { id, ...tracker } : null;
      })
      .filter(Boolean);
  }, [prescription]);

  // ── By Problem tab data ───────────────────────────────────────────────────
  const problems = prescription?.selectedProblems ?? [];

  const filteredProblems = useMemo(() => {
    if (activeCategoryFilter === "all") return problems;
    return problems.filter(p => p.category === activeCategoryFilter);
  }, [problems, activeCategoryFilter]);

  // Unique categories from the user's selected problems
  const usedCategories = useMemo(() => {
    const cats = new Set<CategoryId>();
    problems.forEach(p => cats.add(p.category));
    return Array.from(cats);
  }, [problems]);

  // ── Completion stats ──────────────────────────────────────────────────────
  const todayLogs = logs[today] ?? {};

  const totalTrackers = activeTrackers.length;
  const completedTrackers = Object.keys(todayLogs).length;

  const problemsCompleted = problems.filter(p =>
    p.trackerIds.every(id => todayLogs[id] !== undefined)
  ).length;

  const streak = getStreak();

  // ── Loading state ─────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <div className="w-12 h-12 rounded-2xl bg-primary/20 animate-pulse border-2 border-primary" />
        <p className="mt-4 text-xs font-black uppercase tracking-widest text-brand-900/40">
          Awakening Mint Habit...
        </p>
      </div>
    );
  }

  // ── Empty state ───────────────────────────────────────────────────────────
  if (!prescription) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 rounded-[2rem] bg-brand-50 flex items-center justify-center mb-8 border border-brand-100">
          <LayoutGrid className="w-10 h-10 text-brand-900/20" />
        </div>
        <h1 className="text-3xl font-extrabold text-foreground mb-4">No Protocol Found</h1>
        <p className="text-brand-900/60 max-w-sm mb-10 font-medium">
          You haven't built your custom dashboard protocol yet. Let's start with a fresh diagnosis.
        </p>
        <Link
          href="/onboarding"
          className="px-10 py-5 bg-foreground text-background hover:scale-105 rounded-full font-extrabold text-lg transition-all shadow-xl"
        >
          Start Diagnosis
        </Link>
      </div>
    );
  }

  // ── Main dashboard ────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background text-brand-950 font-sans selection:bg-primary/40 relative pb-24">
      <DashboardHeader />

      {/* Decorative blurs */}
      <div className="fixed top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/20 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="fixed bottom-[-15%] right-[-10%] w-[50%] h-[50%] bg-brand-200/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 relative z-10">

        {/* ── Hero Status Bar ────────────────────────────────────────────── */}
        <section className="mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-[10px] mb-2 block">
                Personal Protocol Active
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight flex items-center gap-4">
                Today's Focus <Zap className="w-7 h-7 fill-primary text-primary" />
              </h1>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-3 flex-wrap">
              {/* Streak */}
              <StreakWidget streak={streak} />

              {/* Overall completion ring */}
              <div className="flex items-center gap-3 bg-brand-50/50 border border-brand-100 px-5 py-3 rounded-2xl shadow-sm backdrop-blur-md">
                <CompletionRing
                  completed={completedTrackers}
                  total={totalTrackers}
                  size={44}
                  strokeWidth={4}
                />
                <div>
                  <p className="text-[9px] font-black tracking-widest uppercase text-brand-900/40">
                    Trackers done
                  </p>
                  <p className="text-lg font-black text-brand-950 leading-tight">
                    {completedTrackers}/{totalTrackers}
                  </p>
                </div>
              </div>

              {/* Problems completed */}
              {problems.length > 0 && (
                <div className="flex items-center gap-3 bg-brand-50/50 border border-brand-100 px-5 py-3 rounded-2xl shadow-sm backdrop-blur-md">
                  <CompletionRing
                    completed={problemsCompleted}
                    total={problems.length}
                    size={44}
                    strokeWidth={4}
                  />
                  <div>
                    <p className="text-[9px] font-black tracking-widest uppercase text-brand-900/40">
                      Problems solved
                    </p>
                    <p className="text-lg font-black text-brand-950 leading-tight">
                      {problemsCompleted}/{problems.length}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── Tab Toggle ─────────────────────────────────────────────────── */}
        <div className="flex items-center gap-2 mb-8 p-1 bg-brand-50/80 border border-brand-100 rounded-2xl w-fit">
          <button
            onClick={() => setActiveTab("problems")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
              activeTab === "problems"
                ? "bg-foreground text-background shadow-sm"
                : "text-brand-900/60 hover:text-foreground hover:bg-brand-100/50"
            }`}
          >
            <ListChecks className="w-4 h-4" />
            By Problem
            {problems.length > 0 && (
              <span
                className={`text-[9px] font-black px-1.5 py-0.5 rounded-full ${
                  activeTab === "problems"
                    ? "bg-background/20 text-background"
                    : "bg-brand-200/50 text-brand-900/60"
                }`}
              >
                {problems.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("all")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
              activeTab === "all"
                ? "bg-foreground text-background shadow-sm"
                : "text-brand-900/60 hover:text-foreground hover:bg-brand-100/50"
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            All Trackers
            <span
              className={`text-[9px] font-black px-1.5 py-0.5 rounded-full ${
                activeTab === "all"
                  ? "bg-background/20 text-background"
                  : "bg-brand-200/50 text-brand-900/60"
              }`}
            >
              {totalTrackers}
            </span>
          </button>
        </div>

        {/* ── Tab Content ────────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">

          {/* ====== BY PROBLEM VIEW ====== */}
          {activeTab === "problems" && (
            <motion.div
              key="problems"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {/* No problems warning (old prescription without selectedProblems) */}
              {problems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed border-brand-100 rounded-[2.5rem] bg-brand-50/20">
                  <p className="text-brand-900/40 font-bold mb-6">
                    Your protocol is from a previous version and doesn't include problem details.
                  </p>
                  <Link
                    href="/onboarding"
                    className="px-8 py-4 bg-foreground text-background rounded-full font-extrabold hover:scale-105 transition-all shadow-xl"
                  >
                    Re-run Diagnosis
                  </Link>
                </div>
              ) : (
                <>
                  {/* Category filter pills */}
                  {usedCategories.length > 1 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      <button
                        onClick={() => setActiveCategoryFilter("all")}
                        className={`px-4 py-1.5 rounded-full border font-bold text-xs transition-all ${
                          activeCategoryFilter === "all"
                            ? "bg-foreground text-background border-foreground"
                            : "border-brand-100 text-brand-900/60 hover:bg-brand-50"
                        }`}
                      >
                        All ({problems.length})
                      </button>
                      {usedCategories.map(cat => {
                        const count = problems.filter(p => p.category === cat).length;
                        const isActive = activeCategoryFilter === cat;
                        return (
                          <button
                            key={cat}
                            onClick={() => setActiveCategoryFilter(cat)}
                            className={`px-4 py-1.5 rounded-full border font-bold text-xs transition-all ${
                              isActive
                                ? "bg-foreground text-background border-foreground"
                                : "border-brand-100 text-brand-900/60 hover:bg-brand-50"
                            }`}
                          >
                            {CATEGORY_LABELS[cat] ?? cat} ({count})
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Problem panels */}
                  <div className="space-y-3">
                    {filteredProblems.map((problem, index) => (
                      <ProblemPanel
                        key={problem.text}
                        problem={problem}
                        index={index}
                        todayLogs={todayLogs}
                        onUpdateLog={(trackerId, val) => updateLog(today, trackerId, val)}
                        defaultOpen={index === 0}
                      />
                    ))}
                  </div>

                  {/* Bottom summary */}
                  <div className="mt-12 flex flex-col items-center justify-center p-10 border-2 border-dashed border-brand-100 rounded-[3rem] bg-brand-50/20 text-center">
                    <Sparkles className="w-6 h-6 text-primary mb-3" />
                    <h3 className="font-extrabold text-lg text-foreground mb-2">
                      {problemsCompleted === problems.length && problems.length > 0
                        ? "All problems addressed today 🎉"
                        : `${problems.length - problemsCompleted} problem${problems.length - problemsCompleted !== 1 ? "s" : ""} remaining`}
                    </h3>
                    <p className="text-brand-900/50 text-sm font-medium max-w-xs">
                      Every tracker logged is a signal sent to your future self.
                    </p>
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* ====== ALL TRACKERS VIEW ====== */}
          {activeTab === "all" && (
            <motion.div
              key="all"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                <AnimatePresence>
                  {activeTrackers.map((t, index) => (
                    <TrackerCard
                      key={t!.id}
                      id={t!.id}
                      title={t!.title}
                      description={t!.description}
                      value={todayLogs[t!.id]}
                      onUpdate={val => updateLog(today, t!.id, val)}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {/* Actions footer */}
              <div className="mt-20 flex flex-col items-center justify-center p-12 border-2 border-dashed border-brand-100 rounded-[3rem] bg-brand-50/20">
                <h3 className="font-extrabold text-xl text-foreground mb-4">Chapter Conclusion</h3>
                <p className="text-brand-900/50 text-sm max-w-sm text-center mb-8 font-medium">
                  Ready to review today's data and plan for tomorrow's momentum?
                </p>
                <button
                  onClick={() => alert("Report generation & AI insight summary would trigger here.")}
                  className="px-10 py-4 bg-brand-950 text-brand-50 rounded-full font-extrabold text-lg transition-all hover:scale-105 shadow-xl hover:shadow-brand-900/20"
                >
                  Generate Insights
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
