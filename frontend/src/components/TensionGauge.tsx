import { RiskLevel, RISK_COLORS } from "../types";

interface TensionGaugeProps {
  score: number;
  level: RiskLevel;
}

export function TensionGauge({ score, level }: TensionGaugeProps) {
  const color = RISK_COLORS[level];
  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-36 h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="#334155"
            strokeWidth="8"
          />
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold" style={{ color }}>
            {score}
          </span>
          <span className="text-xs text-slate-400">/ 100</span>
        </div>
      </div>
      <span
        className="mt-2 text-sm font-semibold uppercase tracking-wider"
        style={{ color }}
      >
        {level}
      </span>
    </div>
  );
}
