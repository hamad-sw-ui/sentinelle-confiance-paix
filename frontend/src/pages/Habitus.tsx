import { TreePine } from "lucide-react";
import { HABITUS_DATA, RACINES_DATA } from "../data/habitus";

export function Habitus() {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <TreePine className="h-7 w-7 text-emerald-400" />
          <h1 className="text-2xl font-bold text-white">
            L'Arbre de Confiance&reg;
          </h1>
        </div>
        <p className="text-sm text-slate-400 max-w-3xl">
          Modele developpe par Pierre Winicki (TrustInside), issu de plus de 10 ans de
          recherche au sein du think tank Institut Confiances. Ce modele identifie les
          facteurs constitutifs de la confiance a l'echelle individuelle,
          organisationnelle et societale.
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Reference : &laquo; Le chemin de la confiance &raquo; — Presses de l'UCAC, 2024
        </p>
      </div>

      {/* 7 Habitus */}
      <div>
        <h2 className="mb-6 text-xl font-bold text-white">
          Les 7 Habitus — Branches de l'Arbre
        </h2>
        <div className="space-y-4">
          {HABITUS_DATA.map((h, i) => (
            <div
              key={h.key}
              className="rounded-xl border bg-slate-800/50 p-6 transition-all hover:bg-slate-800/70"
              style={{ borderColor: `${h.color}30` }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white"
                  style={{ backgroundColor: `${h.color}20`, color: h.color }}
                >
                  {i + 1}
                </div>
                <div className="flex-1">
                  <h3
                    className="text-lg font-semibold mb-1"
                    style={{ color: h.color }}
                  >
                    {h.nom_complet}
                  </h3>
                  <p className="text-sm text-slate-300 mb-3">{h.definition}</p>
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                      Signaux detectes
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {h.signaux.map((signal, j) => (
                        <span
                          key={j}
                          className="rounded-full border px-2.5 py-0.5 text-xs"
                          style={{
                            borderColor: `${h.color}30`,
                            backgroundColor: `${h.color}10`,
                            color: h.color,
                          }}
                        >
                          {signal}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Racines */}
      <div>
        <h2 className="mb-6 text-xl font-bold text-white">
          Les Racines Structurelles
        </h2>
        <p className="mb-6 text-sm text-slate-400 max-w-3xl">
          Sous les habitus, l'Arbre de Confiance&reg; identifie des racines invisibles
          mais determinantes qui conditionnent les comportements. Sentinelle identifie
          celles qui sont impactees dans chaque conflit.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RACINES_DATA.map((racine) => (
            <div
              key={racine.nom}
              className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-5 transition-all hover:bg-slate-800/50"
            >
              <h3 className="mb-2 text-base font-semibold text-amber-400">
                {racine.nom}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {racine.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Risk levels */}
      <div>
        <h2 className="mb-6 text-xl font-bold text-white">
          Niveaux de risque et alertes
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              level: "Faible",
              color: "green",
              desc: "Tensions legeres, dialogue maintenu",
              action: "Surveillance passive",
            },
            {
              level: "Modere",
              color: "amber",
              desc: "Tensions notables, risque de blocage",
              action: "Dialogue preventif recommande",
            },
            {
              level: "Eleve",
              color: "orange",
              desc: "Conflit declare, mefiance forte",
              action: "Mediation urgente a initier",
            },
            {
              level: "Critique",
              color: "red",
              desc: "Rupture de confiance, risque de violence",
              action: "Intervention immediate requise",
            },
          ].map((r) => (
            <div
              key={r.level}
              className={`rounded-xl border border-${r.color}-500/30 bg-${r.color}-500/5 p-5`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`inline-block h-3 w-3 rounded-full bg-${r.color}-400`}
                />
                <h3 className={`text-lg font-semibold text-${r.color}-400`}>
                  {r.level}
                </h3>
              </div>
              <p className="text-sm text-slate-300 mb-1">{r.desc}</p>
              <p className="text-xs text-slate-500 italic">{r.action}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
