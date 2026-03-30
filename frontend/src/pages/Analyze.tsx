import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { ApiKeyInput } from "../components/ApiKeyInput";
import { AnalysisResults } from "../components/AnalysisResults";
import { analyzeText } from "../lib/api";
import { loadApiKey } from "../lib/storage";
import { addCase } from "../lib/storage";
import { AnalysisResult, ConflictCase } from "../types";

export function Analyze() {
  const [text, setText] = useState("");
  const [source, setSource] = useState("");
  const [apiKey, setApiKey] = useState(loadApiKey());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError("Veuillez saisir un texte a analyser.");
      return;
    }
    if (!apiKey) {
      setError("Veuillez fournir votre cle API Anthropic.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const analysis = await analyzeText(text, apiKey, { source });
      setResult(analysis);

      const newCase: ConflictCase = {
        id: `case-${Date.now()}`,
        title: analysis.sujet,
        source: source || "Analyse directe",
        sourceType: "auto",
        conflictType: "",
        location: "",
        date: new Date().toISOString().split("T")[0],
        analysis,
        rawText: text,
      };
      addCase(newCase);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'analyse");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Analyser un texte</h1>
        <p className="text-sm text-slate-400">
          Soumettez un texte provenant de reseaux sociaux, medias ou toute autre source
          pour une analyse selon les 7 habitus de l'Arbre de Confiance&reg;.
        </p>
      </div>

      <ApiKeyInput onKeySet={setApiKey} />

      <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6">
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Source (optionnel)
        </label>
        <select
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="mb-4 w-full rounded-lg border border-slate-600 bg-slate-900/50 px-3 py-2 text-sm text-slate-200 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
        >
          <option value="">-- Selectionnez une source --</option>
          <option value="Facebook">Facebook</option>
          <option value="Twitter/X">Twitter/X</option>
          <option value="LinkedIn">LinkedIn</option>
          <option value="Instagram">Instagram</option>
          <option value="TikTok">TikTok</option>
          <option value="YouTube">YouTube</option>
          <option value="Actualites">Site d'actualites</option>
          <option value="Blog">Blog</option>
          <option value="Forum">Forum</option>
          <option value="Autre">Autre source</option>
        </select>

        <label className="mb-2 block text-sm font-medium text-slate-300">
          Texte a analyser
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Collez ici le texte a analyser (message, article, publication, commentaire...)"
          rows={8}
          className="w-full rounded-lg border border-slate-600 bg-slate-900/50 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 resize-y"
        />

        {error && (
          <div className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-300">
            {error}
          </div>
        )}

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-amber-500/20 transition-all hover:shadow-amber-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Analyse en cours...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Analyser avec l'IA
            </>
          )}
        </button>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-amber-500/20 border-t-amber-500" />
          <p className="text-sm text-slate-400">
            L'IA analyse le texte selon les 7 habitus...
          </p>
          <p className="mt-1 text-xs text-slate-500">Cela prend environ 10 secondes</p>
        </div>
      )}

      {result && <AnalysisResults analysis={result} />}
    </div>
  );
}
