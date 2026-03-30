import { HABITUS_DATA } from "../data/habitus";

interface HabitusBarProps {
  habitusKey: string;
  score: number;
  animated?: boolean;
}

export function HabitusBar({ habitusKey, score, animated = true }: HabitusBarProps) {
  const habitus = HABITUS_DATA.find((h) => h.key === habitusKey);
  const color = habitus?.color || "#6b7280";
  const label = habitus?.nom || habitusKey;

  return (
    <div className="mb-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-slate-300">{label}</span>
        <span className="text-sm font-bold" style={{ color }}>
          {score}%
        </span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-slate-700/50 overflow-hidden">
        <div
          className={`h-full rounded-full ${animated ? "transition-all duration-1000 ease-out" : ""}`}
          style={{
            width: `${score}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
}
