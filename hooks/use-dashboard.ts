"use client";

import { useState, useEffect } from "react";
import type { CategoryId } from "@/lib/core-data";

export type TrackerValue = number | string | boolean;

export interface DailyLogs {
  [date: string]: {
    [trackerId: string]: TrackerValue;
  };
}

export interface PrescribedProblem {
  text: string;
  category: CategoryId;
  trackerIds: string[]; // exactly the 3 tracker IDs for this problem
}

export interface UserPrescription {
  moduleIds: string[];          // legacy — high-level modules (finance, habit, fitness…)
  trackerIds: string[];         // flat deduplicated list of ALL assigned tracker IDs
  selectedProblems: PrescribedProblem[]; // NEW — per-problem detail for connected dashboard
}

export function useDashboard() {
  const [prescription, setPrescription] = useState<UserPrescription | null>(null);
  const [logs, setLogs] = useState<DailyLogs>({});
  const [loading, setLoading] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    const savedPrescription = localStorage.getItem("mint_habit_prescription");
    const savedLogs = localStorage.getItem("mint_habit_logs");

    if (savedPrescription) {
      const parsed = JSON.parse(savedPrescription);
      // Backward-compat: if old prescription has no selectedProblems, still load it
      setPrescription(parsed);
    }
    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    }
    setLoading(false);
  }, []);

  const savePrescription = (newPrescription: UserPrescription) => {
    setPrescription(newPrescription);
    localStorage.setItem("mint_habit_prescription", JSON.stringify(newPrescription));
  };

  const updateLog = (date: string, trackerId: string, value: TrackerValue) => {
    const updatedLogs = {
      ...logs,
      [date]: {
        ...(logs[date] || {}),
        [trackerId]: value,
      },
    };
    setLogs(updatedLogs);
    localStorage.setItem("mint_habit_logs", JSON.stringify(updatedLogs));
  };

  const clearData = () => {
    localStorage.removeItem("mint_habit_prescription");
    localStorage.removeItem("mint_habit_logs");
    setPrescription(null);
    setLogs({});
  };

  // Returns the current streak: consecutive days with >= 50% trackers completed
  const getStreak = (): number => {
    if (!prescription || prescription.trackerIds.length === 0) return 0;
    const total = prescription.trackerIds.length;
    let streak = 0;
    const today = new Date();

    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateKey = d.toISOString().split("T")[0];
      const dayLogs = logs[dateKey] || {};
      const completed = Object.keys(dayLogs).length;
      if (completed / total >= 0.5) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  return {
    prescription,
    logs,
    loading,
    savePrescription,
    updateLog,
    clearData,
    getStreak,
  };
}
