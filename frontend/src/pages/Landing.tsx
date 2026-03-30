import { useNavigate } from "react-router-dom";
import { Shield, TreePine, Eye, BarChart3, FileText, Users } from "lucide-react";

export function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-emerald-500/5" />
        <div className="relative mx-auto max-w-6xl px-4 pt-20 pb-16 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 shadow-lg shadow-amber-500/25">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Sentinelle de Confiance
            <br />
            <span className="bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent">
              pour la Paix
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-400 mb-3">
            Systeme hybride de detection et d'analyse des conflits sociaux
          </p>
          <p className="mx-auto max-w-xl text-sm text-slate-500 mb-8">
            Base sur l'Arbre de Confiance&reg; de Pierre Winicki — TrustInside
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate("/app")}
              className="rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-8 py-3.5 text-lg font-semibold text-white shadow-lg shadow-amber-500/25 transition-all hover:shadow-amber-500/40 hover:scale-105"
            >
              Lancer l'application
            </button>
            <button
              onClick={() => navigate("/app/exemples")}
              className="rounded-xl border border-slate-600 bg-slate-800/50 px-8 py-3.5 text-lg font-semibold text-slate-300 transition-all hover:bg-slate-700/50 hover:border-slate-500"
            >
              Voir les exemples
            </button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-12 text-center text-2xl font-bold text-white">
          Une approche radicalement differente
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Eye,
              title: "Detection multi-sources",
              desc: "Analyse automatique des reseaux sociaux, medias numeriques et saisie terrain manuelle",
              color: "text-blue-400",
              border: "border-blue-500/20",
            },
            {
              icon: TreePine,
              title: "Analyse par habitus",
              desc: "7 habitus de l'Arbre de Confiance pour comprendre POURQUOI la confiance se degrade",
              color: "text-emerald-400",
              border: "border-emerald-500/20",
            },
            {
              icon: BarChart3,
              title: "Diagnostic & recommandation",
              desc: "Passer de l'observation a l'action avec des pistes concretes basees sur le modele scientifique",
              color: "text-amber-400",
              border: "border-amber-500/20",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className={`rounded-xl border ${feature.border} bg-slate-800/30 p-6 transition-all hover:bg-slate-800/50`}
            >
              <feature.icon className={`mb-4 h-8 w-8 ${feature.color}`} />
              <h3 className="mb-2 text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison table */}
      <div className="mx-auto max-w-4xl px-4 py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-white">
          Positionnement
        </h2>
        <div className="overflow-hidden rounded-xl border border-slate-700/50">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-800/80">
                <th className="px-4 py-3 text-left font-semibold text-slate-400">
                  Outils classiques
                </th>
                <th className="px-4 py-3 text-left font-semibold text-amber-400">
                  Sentinelle de Confiance
                </th>
                <th className="px-4 py-3 text-left font-semibold text-emerald-400">
                  Valeur ajoutee
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              <tr className="bg-slate-900/30">
                <td className="px-4 py-3 text-slate-400">
                  Comptage de messages negatifs
                </td>
                <td className="px-4 py-3 text-slate-300">
                  Analyse structurelle par habitus
                </td>
                <td className="px-4 py-3 text-emerald-300">
                  Comprendre POURQUOI
                </td>
              </tr>
              <tr className="bg-slate-900/50">
                <td className="px-4 py-3 text-slate-400">
                  Detection en ligne uniquement
                </td>
                <td className="px-4 py-3 text-slate-300">
                  Hybride : numerique + terrain
                </td>
                <td className="px-4 py-3 text-emerald-300">
                  Signaux non numerises
                </td>
              </tr>
              <tr className="bg-slate-900/30">
                <td className="px-4 py-3 text-slate-400">Alerte generique</td>
                <td className="px-4 py-3 text-slate-300">
                  Diagnostic + recommandation ciblee
                </td>
                <td className="px-4 py-3 text-emerald-300">
                  De l'observation a l'action
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Target users */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-white">
          Utilisateurs cibles
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Users, label: "Institutions publiques" },
            { icon: Shield, label: "Organisations internationales" },
            { icon: FileText, label: "Chercheurs et academiques" },
            { icon: Eye, label: "Mediateurs et facilitateurs" },
          ].map((user, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-lg border border-slate-700/30 bg-slate-800/20 p-4"
            >
              <user.icon className="h-5 w-5 text-amber-400 shrink-0" />
              <span className="text-sm text-slate-300">{user.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center">
        <p className="text-sm text-slate-500">
          Arbre de Confiance&reg; — Pierre Winicki — TrustInside
        </p>
        <p className="mt-1 text-xs text-slate-600">
          Porteurs du projet : Pierre Winicki et Abdoulaye Bouba — Catharsis
        </p>
        <p className="mt-1 text-xs text-slate-600">
          Reference : &laquo; Le chemin de la confiance &raquo; — Presses de l'UCAC, 2024
        </p>
      </footer>
    </div>
  );
}
