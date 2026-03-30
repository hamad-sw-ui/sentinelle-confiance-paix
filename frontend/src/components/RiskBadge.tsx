import { RiskLevel, RISK_BG_COLORS } from "../types";

interface RiskBadgeProps {
  level: RiskLevel;
  size?: "sm" | "md" | "lg";
}

export function RiskBadge({ level, size = "md" }: RiskBadgeProps) {
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-1.5 text-base",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border font-semibold ${RISK_BG_COLORS[level]} ${sizeClasses[size]}`}
    >
      <span
        className={`mr-1.5 inline-block h-2 w-2 rounded-full ${
          level === "Faible"
            ? "bg-green-400"
            : level === "Modere"
            ? "bg-amber-400"
            : level === "Eleve"
            ? "bg-orange-400"
            : "bg-red-400"
        }`}
      />
      {level}
    </span>
  );
}
