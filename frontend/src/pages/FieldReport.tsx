import { useState } from "react";
import { MapPin, Loader2, Send } from "lucide-react";
import { ApiKeyInput } from "../components/ApiKeyInput";
import { AnalysisResults } from "../components/AnalysisResults";
import { analyzeFieldReport } from "../lib/api";
import { loadApiKey, addCase } from "../lib/storage";
import { AnalysisResult, ConflictCase } from "../types";

export function FieldReport() {
  const [apiKey, setApiKey] = useState(loadApiKey());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const [form, setForm] = useState({
    title: "",
    summary: "",
    description: "",
    conflictType: "",
    actors: "",
    location: "",
    dateStart: "",
    tensionLevel: "",
    source: "",
    keywords: "",
  });

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!form.title || !form.description || !form.conflictType || !form.tensionLevel) {
      setError("Veuillez remplir les champs obligatoires (titre, description, type de conflit, niveau de tension).");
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
      const analysis = await analyzeFieldReport(form, apiKey);
      setResult(analysis);

      const newCase: ConflictCase = {
        id: `field-${Date.now()}`,
        title: form.title,
        source: form.source || "Terrain",
        sourceType: "terrain",
        conflictType: form.conflictType,
        location: form.location,
        date: form.dateStart || new Date().toISOString().split("T")[0],
        analysis,
        rawText: `${form.title}\n${form.summary}\n${form.description}`,
      };
      addCase(newCase);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'analyse");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-600 bg-slate-900/50 px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500";
  const labelClass = "mb-1.5 block text-sm font-medium text-slate-300";

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="h-6 w-6 text-emerald-400" />
          <h1 className="text-2xl font-bold text-white">Signaler un cas terrain</h1>
        </div>
        <p className="text-sm text-slate-400">
          Pour les situations non numerisees, remplissez ce formulaire structure pour signaler un cas observe sur le terrain.
        </p>
      </div>

      <ApiKeyInput onKeySet={setApiKey} />

      <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Titre du cas *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="Ex: Conflit foncier intercommunautaire"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Type de conflit *</label>
            <select
              value={form.conflictType}
              onChange={(e) => updateField("conflictType", e.target.value)}
              className={inputClass}
            >
              <option value="">-- Selectionnez --</option>
              <option value="Institutionnel">Institutionnel</option>
              <option value="Politique">Politique</option>
              <option value="Social">Social</option>
              <option value="Economique">Economique</option>
              <option value="Identitaire">Identitaire</option>
              <option value="Gouvernance">De gouvernance</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>Resume du probleme</label>
          <input
            type="text"
            value={form.summary}
            onChange={(e) => updateField("summary", e.target.value)}
            placeholder="Resume en une phrase"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Description detaillee *</label>
          <textarea
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Decrivez la situation observee en detail..."
            rows={6}
            className={`${inputClass} resize-y`}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Acteurs concernes</label>
            <input
              type="text"
              value={form.actors}
              onChange={(e) => updateField("actors", e.target.value)}
              placeholder="Personnes, organisations, groupes impliques"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Lieu et contexte geographique</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => updateField("location", e.target.value)}
              placeholder="Ex: Yaounde, Region du Centre"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label className={labelClass}>Date de debut</label>
            <input
              type="date"
              value={form.dateStart}
              onChange={(e) => updateField("dateStart", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Niveau de tension percu *</label>
            <select
              value={form.tensionLevel}
              onChange={(e) => updateField("tensionLevel", e.target.value)}
              className={inputClass}
            >
              <option value="">-- Selectionnez --</option>
              <option value="Faible">Faible</option>
              <option value="Modere">Modere</option>
              <option value="Eleve">Eleve</option>
              <option value="Critique">Critique</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Source de l'information</label>
            <select
              value={form.source}
              onChange={(e) => updateField("source", e.target.value)}
              className={inputClass}
            >
              <option value="">-- Selectionnez --</option>
              <option value="Terrain">Observation terrain</option>
              <option value="Reunion">Reunion</option>
              <option value="Institution">Institution</option>
              <option value="Reseau social">Reseau social</option>
              <option value="Media">Media</option>
              <option value="Confidentiel">Confidentiel</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>Mots-cles (optionnel)</label>
          <input
            type="text"
            value={form.keywords}
            onChange={(e) => updateField("keywords", e.target.value)}
            placeholder="Ex: foncier, eleveurs, agriculteurs"
            className={inputClass}
          />
        </div>

        {error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-300">
            {error}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:shadow-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Analyse en cours...
            </>
          ) : (
            <>
              <Send className="h-5 w-5" />
              Soumettre et analyser
            </>
          )}
        </button>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-emerald-500/20 border-t-emerald-500" />
          <p className="text-sm text-slate-400">
            L'IA analyse le cas terrain selon les 7 habitus...
          </p>
        </div>
      )}

      {result && <AnalysisResults analysis={result} />}
    </div>
  );
}
