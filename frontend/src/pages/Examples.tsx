import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Eye } from "lucide-react";
import { EXAMPLE_CASES } from "../data/examples";
import { RiskBadge } from "../components/RiskBadge";

export function Examples() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState("all");

  const types = Array.from(new Set(EXAMPLE_CASES.map((c) => c.conflictType)));

  const filtered =
    selectedType === "all"
      ? EXAMPLE_CASES
      : EXAMPLE_CASES.filter((c) => c.conflictType === selectedType);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="h-6 w-6 text-amber-400" />
          <h1 className="text-2xl font-bold text-white">
            Exemples pre-analyses
          </h1>
        </div>
        <p className="text-sm text-slate-400">
          8 cas pre-analyses couvrant differentes typologies de conflits en Afrique.
          Accessibles sans cle API — pour demonstration, formation et reference.
        </p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedType("all")}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            selectedType === "all"
              ? "bg-amber-500 text-white"
              : "bg-slate-800 text-slate-400 hover:bg-slate-700"
          }`}
        >
          Tous ({EXAMPLE_CASES.length})
        </button>
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              selectedType === type
                ? "bg-amber-500 text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((c, i) => (
          <div
            key={c.id}
            className="group rounded-xl border border-slate-700/50 bg-slate-800/50 p-5 transition-all hover:bg-slate-800/70 hover:border-slate-600/50 cursor-pointer"
            onClick={() =>
              navigate(`/app/cas/${c.id}`, { state: { caseData: c } })
            }
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-700/50 text-xs font-bold text-slate-400">
                  {i + 1}
                </span>
                <h3 className="text-base font-semibold text-white group-hover:text-amber-300 transition-colors">
                  {c.title}
                </h3>
              </div>
              <RiskBadge level={c.analysis.niveau_tension} size="sm" />
            </div>

            <p className="mb-3 text-sm text-slate-400 line-clamp-2">
              {c.rawText}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className={`rounded-full px-2 py-0.5 ${
                c.sourceType === "terrain"
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                  : "bg-blue-500/10 text-blue-400 border border-blue-500/30"
              }`}>
                {c.source}
              </span>
              <span>{c.conflictType}</span>
              <span>{c.location}</span>
              <span className="ml-auto flex items-center gap-1 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="h-3.5 w-3.5" />
                Voir l'analyse
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
