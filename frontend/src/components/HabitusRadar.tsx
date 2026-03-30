import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import { HabitusScore, HABITUS_LABELS } from "../types";

interface HabitusRadarProps {
  scores: HabitusScore;
}

export function HabitusRadar({ scores }: HabitusRadarProps) {
  const data = (Object.keys(scores) as Array<keyof HabitusScore>).map((key) => ({
    habitus: HABITUS_LABELS[key],
    score: scores[key],
    fullMark: 100,
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
        <PolarGrid stroke="#334155" />
        <PolarAngleAxis
          dataKey="habitus"
          tick={{ fill: "#94a3b8", fontSize: 11 }}
        />
        <PolarRadiusAxis
          angle={90}
          domain={[0, 100]}
          tick={{ fill: "#64748b", fontSize: 10 }}
          tickCount={5}
        />
        <Radar
          name="Tension"
          dataKey="score"
          stroke="#f59e0b"
          fill="#f59e0b"
          fillOpacity={0.25}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
