import { ConflictCase } from "../types";

const STORAGE_KEY = "sentinelle_cases";
const API_KEY_STORAGE = "sentinelle_api_key";

export function loadCases(): ConflictCase[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch {
    console.error("Erreur de chargement des cas");
  }
  return [];
}

export function saveCases(cases: ConflictCase[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
  } catch {
    console.error("Erreur de sauvegarde des cas");
  }
}

export function addCase(newCase: ConflictCase): void {
  const cases = loadCases();
  cases.unshift(newCase);
  saveCases(cases);
}

export function deleteCase(id: string): void {
  const cases = loadCases().filter((c) => c.id !== id);
  saveCases(cases);
}

export function loadApiKey(): string {
  return localStorage.getItem(API_KEY_STORAGE) || "";
}

export function saveApiKey(key: string): void {
  localStorage.setItem(API_KEY_STORAGE, key);
}
