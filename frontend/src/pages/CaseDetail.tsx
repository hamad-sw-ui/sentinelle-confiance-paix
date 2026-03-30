import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AnalysisResults } from "../components/AnalysisResults";
import { ConflictCase } from "../types";
import { EXAMPLE_CASES } from "../data/examples";
import { loadCases } from "../lib/storage";

export function CaseDetail() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const stateCase = (location.state as { caseData?: ConflictCase })?.caseData;

  const caseData =
    stateCase ||
    EXAMPLE_CASES.find((c) => c.id === id) ||
    loadCases().find((c) => c.id === id);

  if (!caseData) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-slate-400 mb-4">Cas non trouve.</p>
        <button
          onClick={() => navigate("/app/dashboard")}
          className="text-amber-400 hover:text-amber-300"
        >
          Retour au tableau de bord
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour
      </button>

      <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-5">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-3">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            caseData.sourceType === "terrain"
              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
              : "bg-blue-500/10 text-blue-400 border border-blue-500/30"
          }`}>
            {caseData.source}
          </span>
          {caseData.conflictType && (
            <span className="rounded-full border border-slate-600 px-2.5 py-0.5">
              {caseData.conflictType}
            </span>
          )}
          {caseData.location && <span>{caseData.location}</span>}
          <span>{caseData.date}</span>
        </div>
        <h2 className="text-xl font-bold text-white mb-3">{caseData.title}</h2>
        <p className="text-sm text-slate-400 leading-relaxed whitespace-pre-wrap">
          {caseData.rawText}
        </p>
      </div>

      <AnalysisResults analysis={caseData.analysis} />
    </div>
  );
}
