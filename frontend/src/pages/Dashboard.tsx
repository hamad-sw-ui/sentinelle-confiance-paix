import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  AlertTriangle,
  AlertCircle,
  Shield,
  Activity,
  Trash2,
  Eye,
  Filter,
} from "lucide-react";
import { ConflictCase, RiskLevel } from "../types";
import { loadCases, deleteCase } from "../lib/storage";
import { EXAMPLE_CASES } from "../data/examples";
import { RiskBadge } from "../components/RiskBadge";
import { HabitusRadar } from "../components/HabitusRadar";

export function Dashboard() {
  const navigate = useNavigate();
  const [cases, setCases] = useState<ConflictCase[]>([]);
  const [sourceFilter, setSourceFilter] = useState<"all" | "auto" | "terrain">("all");
  const [riskFilter, setRiskFilter] = useState<RiskLevel | "all">("all");
  const [showExamples, setShowExamples] = useState(true);

  useEffect(() => {
    setCases(loadCases());
  }, []);

  const allCases = showExamples ? [...cases, ...EXAMPLE_CASES] : cases;

  const filteredCases = allCases.filter((c) => {
    if (sourceFilter !== "all" && c.sourceType !== sourceFilter) return false;
    if (riskFilter !== "all" && c.analysis.niveau_tension !== riskFilter) return false;
    return true;
  });

  const countByRisk = (level: RiskLevel) =>
    allCases.filter((c) => c.analysis.niveau_tension === level).length;

  const avgScores = allCases.length > 0
    ? {
        coresponsabilite: Math.round(
          allCases.reduce((s, c) => s + c.analysis.habitus_scores.coresponsabilite, 0) / allCases.length
        ),
        empathie: Math.round(
          allCases.reduce((s, c) => s + c.analysis.habitus_scores.empathie, 0) / allCases.length
        ),
        coherence: Math.round(
          allCases.reduce((s, c) => s + c.analysis.habitus_scores.coherence, 0) / allCases.length
        ),
        independance: Math.round(
          allCases.reduce((s, c) => s + c.analysis.habitus_scores.independance, 0) / allCases.length
        ),
        incertitude: Math.round(
          allCases.reduce((s, c) => s + c.analysis.habitus_scores.incertitude, 0) / allCases.length
        ),
        echec: Math.round(
          allCases.reduce((s, c) => s + c.analysis.habitus_scores.echec, 0) / allCases.length
        ),
        temporalite: Math.round(
          allCases.reduce((s, c) => s + c.analysis.habitus_scores.temporalite, 0) / allCases.length
        ),
      }
    : null;

  const handleDelete = (id: string) => {
    deleteCase(id);
    setCases(loadCases());
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Tableau de bord</h1>
        <p className="text-sm text-slate-400">
          Vue centralisee de tous les cas analyses — compteurs, radar et liste des conflits.
        </p>
      </div>

      {/* Counters */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-4 text-center">
          <BarChart3 className="mx-auto mb-2 h-6 w-6 text-blue-400" />
          <p className="text-2xl font-bold text-white">{allCases.length}</p>
          <p className="text-xs text-slate-400">Total cas</p>
        </div>
        <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-4 text-center">
          <Shield className="mx-auto mb-2 h-6 w-6 text-green-400" />
          <p className="text-2xl font-bold text-green-400">{countByRisk("Faible")}</p>
          <p className="text-xs text-slate-400">Faible</p>
        </div>
        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-center">
          <Activity className="mx-auto mb-2 h-6 w-6 text-amber-400" />
          <p className="text-2xl font-bold text-amber-400">{countByRisk("Modere")}</p>
          <p className="text-xs text-slate-400">Modere</p>
        </div>
        <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-4 text-center">
          <AlertCircle className="mx-auto mb-2 h-6 w-6 text-orange-400" />
          <p className="text-2xl font-bold text-orange-400">{countByRisk("Eleve")}</p>
          <p className="text-xs text-slate-400">Eleve</p>
        </div>
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-center">
          <AlertTriangle className="mx-auto mb-2 h-6 w-6 text-red-400" />
          <p className="text-2xl font-bold text-red-400">{countByRisk("Critique")}</p>
          <p className="text-xs text-slate-400">Critique</p>
        </div>
      </div>

      {/* Radar global */}
      {avgScores && (
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">
            Radar des tensions — Moyenne globale
          </h2>
          <HabitusRadar scores={avgScores} />
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-400" />
          <span className="text-sm text-slate-400">Filtrer :</span>
        </div>
        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value as "all" | "auto" | "terrain")}
          className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-sm text-slate-300 focus:border-amber-500 focus:outline-none"
        >
          <option value="all">Toutes sources</option>
          <option value="auto">Automatique</option>
          <option value="terrain">Terrain</option>
        </select>
        <select
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value as RiskLevel | "all")}
          className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-sm text-slate-300 focus:border-amber-500 focus:outline-none"
        >
          <option value="all">Tous niveaux</option>
          <option value="Faible">Faible</option>
          <option value="Modere">Modere</option>
          <option value="Eleve">Eleve</option>
          <option value="Critique">Critique</option>
        </select>
        <label className="flex items-center gap-2 text-sm text-slate-400">
          <input
            type="checkbox"
            checked={showExamples}
            onChange={(e) => setShowExamples(e.target.checked)}
            className="rounded border-slate-600 bg-slate-800 text-amber-500 focus:ring-amber-500"
          />
          Inclure les exemples
        </label>
      </div>

      {/* Cases list */}
      <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700/50 bg-slate-800/80">
                <th className="px-4 py-3 text-left font-medium text-slate-400">Cas</th>
                <th className="px-4 py-3 text-left font-medium text-slate-400">Source</th>
                <th className="px-4 py-3 text-left font-medium text-slate-400">Risque</th>
                <th className="px-4 py-3 text-left font-medium text-slate-400">Habitus dominant</th>
                <th className="px-4 py-3 text-left font-medium text-slate-400">Lieu</th>
                <th className="px-4 py-3 text-left font-medium text-slate-400">Date</th>
                <th className="px-4 py-3 text-right font-medium text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/30">
              {filteredCases.map((c) => (
                <tr
                  key={c.id}
                  className="transition-colors hover:bg-slate-700/20"
                >
                  <td className="px-4 py-3">
                    <span className="font-medium text-slate-200">{c.title}</span>
                    {c.conflictType && (
                      <span className="ml-2 text-xs text-slate-500">
                        ({c.conflictType})
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                      c.sourceType === "terrain"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                        : "bg-blue-500/10 text-blue-400 border border-blue-500/30"
                    }`}>
                      {c.source}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <RiskBadge level={c.analysis.niveau_tension} size="sm" />
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    {c.analysis.habitus_dominant.nom}
                  </td>
                  <td className="px-4 py-3 text-slate-400">{c.location || "—"}</td>
                  <td className="px-4 py-3 text-slate-400">{c.date}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() =>
                          navigate(`/app/cas/${c.id}`, { state: { caseData: c } })
                        }
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"
                        title="Voir le detail"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      {!c.id.startsWith("ex-") && (
                        <button
                          onClick={() => handleDelete(c.id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-red-500/20 hover:text-red-400 transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredCases.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                    Aucun cas ne correspond aux filtres selectionnes.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
