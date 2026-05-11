"use client";

interface CompletionRingProps {
  completed: number;
  total: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function CompletionRing({
  completed,
  total,
  size = 48,
  strokeWidth = 4,
  className = "",
}: CompletionRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = total === 0 ? 0 : Math.min(completed / total, 1);
  const offset = circumference * (1 - pct);

  const isComplete = pct === 1;
  const isEmpty = pct === 0;

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
      >
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-brand-100"
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={
            isComplete
              ? "text-primary transition-all duration-700"
              : isEmpty
              ? "text-brand-200 transition-all duration-700"
              : "text-primary/70 transition-all duration-700"
          }
        />
      </svg>
      {/* Inner label */}
      <span
        className={`absolute text-[10px] font-black tabular-nums ${
          isComplete ? "text-primary" : "text-brand-900/60"
        }`}
      >
        {completed}/{total}
      </span>
    </div>
  );
}
