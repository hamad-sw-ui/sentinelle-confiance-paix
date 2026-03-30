export interface HabitusScore {
  coresponsabilite: number;
  empathie: number;
  coherence: number;
  independance: number;
  incertitude: number;
  echec: number;
  temporalite: number;
}

export interface HabitusDominant {
  nom: string;
  nom_complet: string;
  definition: string;
  description: string;
}

export interface RacineImpactee {
  nom: string;
  description: string;
}

export interface AnalysisResult {
  sujet: string;
  niveau_tension: "Faible" | "Modere" | "Eleve" | "Critique";
  tension_score: number;
  habitus_dominant: HabitusDominant;
  habitus_scores: HabitusScore;
  racines_impactees: RacineImpactee[];
  cause_profonde: string;
  questionnement_socratique: string[];
  interpretation_strategique: string;
  recommandation: string;
  signaux_detectes: string[];
}

export interface ConflictCase {
  id: string;
  title: string;
  source: string;
  sourceType: "auto" | "terrain";
  conflictType: string;
  location: string;
  date: string;
  analysis: AnalysisResult;
  rawText: string;
}

export type RiskLevel = "Faible" | "Modere" | "Eleve" | "Critique";

export const RISK_COLORS: Record<RiskLevel, string> = {
  Faible: "#22c55e",
  Modere: "#f59e0b",
  Eleve: "#f97316",
  Critique: "#ef4444",
};

export const RISK_BG_COLORS: Record<RiskLevel, string> = {
  Faible: "bg-green-500/10 text-green-400 border-green-500/30",
  Modere: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  Eleve: "bg-orange-500/10 text-orange-400 border-orange-500/30",
  Critique: "bg-red-500/10 text-red-400 border-red-500/30",
};

export const HABITUS_LABELS: Record<keyof HabitusScore, string> = {
  coresponsabilite: "Coresponsabilite",
  empathie: "Empathie",
  coherence: "Coherence",
  independance: "Independance",
  incertitude: "Incertitude",
  echec: "Droit a l'echec",
  temporalite: "Temporalite",
};

export const HABITUS_FULL_LABELS: Record<keyof HabitusScore, string> = {
  coresponsabilite: "Coresponsabilite, Cooperation, Emulation",
  empathie: "Empathie, Bienveillance, Reconnaissance",
  coherence: "Coherence paroles/actes, Honnetete",
  independance: "Independance de jugement",
  incertitude: "Acceptation incertitude et complexite",
  echec: "Droit a l'echec et a la reussite",
  temporalite: "Temporalite court/long terme",
};
