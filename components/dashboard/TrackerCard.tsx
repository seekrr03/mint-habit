"use client";

import { motion } from "framer-motion";
import { TrackerValue } from "@/hooks/use-dashboard";
import { Plus, Minus, Check, Save } from "lucide-react";
import { useState } from "react";

interface TrackerCardProps {
  id: string;
  title: string;
  description: string;
  value?: TrackerValue;
  onUpdate: (value: TrackerValue) => void;
}

export function TrackerCard({ id, title, description, value, onUpdate }: TrackerCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  // Determine input type based on ID or keywords (simplified for first version)
  // Logic: 
  // TF-001 to TF-012: Often Ratings/Duration
  // TF-013: Volume (Hydration)
  // TF-005, TF-024: Boolean (Routine)

  const isBoolean = description.toLowerCase().includes("did you") || description.toLowerCase().includes("check off");
  const isVolume = description.toLowerCase().includes("volume") || description.toLowerCase().includes("liters") || id === "TF-013";
  const isRating = description.toLowerCase().includes("rate") || description.toLowerCase().includes("level") || description.toLowerCase().includes("score");
  const isJournal = description.toLowerCase().includes("write") || description.toLowerCase().includes("journal");

  const renderInput = () => {
    if (isBoolean) {
      return (
        <button 
          onClick={() => onUpdate(!value)}
          className={`w-full py-4 rounded-xl font-bold transition-all border-2 flex items-center justify-center gap-2 ${
            value 
              ? "bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/20" 
              : "bg-background border-brand-100 text-brand-900/40 hover:border-brand-200"
          }`}
        >
          {value ? <Check className="w-5 h-5" /> : null}
          {value ? "Completed" : "Mark Done"}
        </button>
      );
    }

    if (isVolume || typeof value === 'number') {
      const numValue = Number(value || 0);
      return (
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onUpdate(Math.max(0, numValue - 0.25))}
            className="w-10 h-10 rounded-full bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-900 hover:bg-brand-100 transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="flex-1 text-center font-black text-2xl text-foreground">
            {numValue}
          </span>
          <button 
            onClick={() => onUpdate(numValue + 0.25)}
            className="w-10 h-10 rounded-full bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-900 hover:bg-brand-100 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      );
    }

    if (isRating) {
        return (
            <div className="grid grid-cols-5 gap-2">
                {[2, 4, 6, 8, 10].map((rating) => (
                    <button
                        key={rating}
                        onClick={() => onUpdate(rating)}
                        className={`py-2 rounded-lg font-bold text-xs transition-all border ${
                            Number(value) === rating 
                                ? "bg-primary border-primary text-primary-foreground" 
                                : "bg-background border-brand-100 text-brand-900/60 hover:border-brand-200"
                        }`}
                    >
                        {rating}
                    </button>
                ))}
            </div>
        )
    }

    return (
      <div className="space-y-2">
        <textarea 
          placeholder="Add a quick note..."
          value={String(value || "")}
          onChange={(e) => onUpdate(e.target.value)}
          className="w-full bg-background border border-brand-100 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all min-h-[80px]"
        />
      </div>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-brand-50/50 border border-brand-100 rounded-[2rem] p-6 hover:shadow-xl hover:shadow-brand-900/5 transition-all flex flex-col justify-between"
    >
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black tracking-widest uppercase text-primary bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
                {id}
            </span>
            {value !== undefined && (
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(152,251,152,0.8)]" />
            )}
        </div>
        <h3 className="font-extrabold text-brand-950 leading-tight mb-1">{title}</h3>
        <p className="text-xs text-brand-900/60 font-medium leading-relaxed">{description}</p>
      </div>

      <div className="mt-auto pt-4">
        {renderInput()}
      </div>
    </motion.div>
  );
}
