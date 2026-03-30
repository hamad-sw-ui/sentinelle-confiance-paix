import { AnalysisResult, HabitusScore } from "../types";
import { RiskBadge } from "./RiskBadge";
import { TensionGauge } from "./TensionGauge";
import { HabitusBar } from "./HabitusBar";
import { HabitusRadar } from "./HabitusRadar";
import {
  AlertTriangle,
  TreePine,
  MessageCircleQuestion,
  Target,
  Lightbulb,
  Radio,
} from "lucide-react";

interface AnalysisResultsProps {
  analysis: AnalysisResult;
}

export function AnalysisResults({ analysis }: AnalysisResultsProps) {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="rounded-xl border border-slate-700/50 bg-gradient-to-r from-slate-800/80 to-slate-800/40 p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {analysis.sujet}
            </h2>
            <RiskBadge level={analysis.niveau_tension} size="lg" />
          </div>
          <TensionGauge
            score={analysis.tension_score}
            level={analysis.niveau_tension}
          />
        </div>
      </div>

      {/* Habitus dominant */}
      <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-6">
        <div className="flex items-center gap-2 mb-3">
          <Target className="h-5 w-5 text-amber-400" />
          <h3 className="text-lg font-semibold text-amber-400">
            Habitus dominant : {analysis.habitus_dominant.nom}
          </h3>
        </div>
        <p className="text-sm text-slate-400 mb-2">
          <span className="font-medium text-slate-300">
            {analysis.habitus_dominant.nom_complet}
          </span>{" "}
          — {analysis.habitus_dominant.definition}
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">
          {analysis.habitus_dominant.description}
        </p>
      </div>

      {/* Scores + Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Repartition par habitus
          </h3>
          {(Object.keys(analysis.habitus_scores) as Array<keyof HabitusScore>).map(
            (key) => (
              <HabitusBar
                key={key}
                habitusKey={key}
                score={analysis.habitus_scores[key]}
              />
            )
          )}
        </div>
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Radar des tensions
          </h3>
          <HabitusRadar scores={analysis.habitus_scores} />
        </div>
      </div>

      {/* Signaux detectes */}
      <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6">
        <div className="flex items-center gap-2 mb-3">
          <Radio className="h-5 w-5 text-blue-400" />
          <h3 className="text-lg font-semibold text-white">Signaux detectes</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {analysis.signaux_detectes.map((signal, i) => (
            <span
              key={i}
              className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm text-blue-300"
            >
              {signal}
            </span>
          ))}
        </div>
      </div>

      {/* Racines structurelles */}
      <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6">
        <div className="flex items-center gap-2 mb-4">
          <TreePine className="h-5 w-5 text-green-400" />
          <h3 className="text-lg font-semibold text-white">
            Racines structurelles impactees
          </h3>
        </div>
        <div className="space-y-3">
          {analysis.racines_impactees.map((racine, i) => (
            <div
              key={i}
              className="rounded-lg border border-slate-600/30 bg-slate-700/20 p-4"
            >
              <h4 className="text-sm font-semibold text-green-400 mb-1">
                {racine.nom}
              </h4>
              <p className="text-sm text-slate-300">{racine.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cause profonde */}
      <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="h-5 w-5 text-red-400" />
          <h3 className="text-lg font-semibold text-white">
            Cause profonde identifiee
          </h3>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          {analysis.cause_profonde}
        </p>
      </div>

      {/* Questionnement socratique */}
      <div className="rounded-xl border border-purple-500/30 bg-purple-500/5 p-6">
        <div className="flex items-center gap-2 mb-4">
          <MessageCircleQuestion className="h-5 w-5 text-purple-400" />
          <h3 className="text-lg font-semibold text-purple-300">
            Questionnement socratique
          </h3>
        </div>
        <ul className="space-y-3">
          {analysis.questionnement_socratique.map((question, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-500/20 text-xs font-bold text-purple-300">
                {i + 1}
              </span>
              <p className="text-sm text-slate-300 leading-relaxed">{question}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Interpretation strategique */}
      <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6">
        <div className="flex items-center gap-2 mb-3">
          <Target className="h-5 w-5 text-cyan-400" />
          <h3 className="text-lg font-semibold text-white">
            Interpretation strategique
          </h3>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed italic">
          {analysis.interpretation_strategique}
        </p>
      </div>

      {/* Recommandation */}
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-6">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="h-5 w-5 text-emerald-400" />
          <h3 className="text-lg font-semibold text-emerald-300">
            Piste d'action recommandee
          </h3>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          {analysis.recommandation}
        </p>
      </div>
    </div>
  );
}
