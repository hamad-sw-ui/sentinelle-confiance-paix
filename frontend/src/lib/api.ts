import { AnalysisResult } from "../types";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function analyzeText(
  text: string,
  apiKey: string,
  options?: {
    source?: string;
    conflictType?: string;
    location?: string;
    actors?: string;
    tensionLevel?: string;
  }
): Promise<AnalysisResult> {
  const response = await fetch(`${API_URL}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      api_key: apiKey,
      source: options?.source || "",
      conflict_type: options?.conflictType || "",
      location: options?.location || "",
      actors: options?.actors || "",
      tension_level: options?.tensionLevel || "",
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ detail: "Erreur inconnue" }));
    throw new Error(err.detail || `Erreur ${response.status}`);
  }

  const data = await response.json();
  return data.analysis;
}

export async function analyzeFieldReport(
  report: {
    title: string;
    summary: string;
    description: string;
    conflictType: string;
    actors: string;
    location: string;
    dateStart: string;
    tensionLevel: string;
    source: string;
    keywords: string;
  },
  apiKey: string
): Promise<AnalysisResult> {
  const response = await fetch(`${API_URL}/api/analyze-field-report`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: report.title,
      summary: report.summary,
      description: report.description,
      conflict_type: report.conflictType,
      actors: report.actors,
      location: report.location,
      date_start: report.dateStart,
      tension_level: report.tensionLevel,
      source: report.source,
      keywords: report.keywords,
      api_key: apiKey,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ detail: "Erreur inconnue" }));
    throw new Error(err.detail || `Erreur ${response.status}`);
  }

  const data = await response.json();
  return data.analysis;
}
