export interface HabitusInfo {
  key: string;
  nom: string;
  nom_complet: string;
  definition: string;
  signaux: string[];
  color: string;
}

export const HABITUS_DATA: HabitusInfo[] = [
  {
    key: "coresponsabilite",
    nom: "Coresponsabilite",
    nom_complet: "Coresponsabilite, Cooperation, Emulation",
    definition:
      "Prendre conscience des consequences de ses actes sur les autres, capacite a travailler ensemble",
    signaux: [
      "Blocages",
      "Refus de dialoguer",
      "Conflits ouverts",
      "Individualisme",
      "Fonctionnement en silo",
    ],
    color: "#3b82f6",
  },
  {
    key: "empathie",
    nom: "Empathie",
    nom_complet:
      "Empathie, Bienveillance, Reconnaissance, Acceptation de la Difference",
    definition:
      "Capacite a maitriser son ego, a faire preuve d'humilite, a accepter l'alterite",
    signaux: ["Mepris", "Exclusion", "Discrimination"],
    color: "#8b5cf6",
  },
  {
    key: "coherence",
    nom: "Coherence",
    nom_complet:
      "Coherence entre Paroles et Actes, Lisibilite et Respect des Regles du Jeu, Honnetete, Authenticite, Loyaute",
    definition:
      "Alignement entre paroles et actes, clarte des intentions",
    signaux: [
      "Mensonges",
      "Promesses non tenues",
      "Contradictions",
      "Opacite",
      "Machiavelisme",
    ],
    color: "#ec4899",
  },
  {
    key: "independance",
    nom: "Independance",
    nom_complet:
      "Independance de Jugement face aux Conflits d'Interets ou de Valeurs",
    definition: "Capacite de discernement, de hauteur de vue",
    signaux: [
      "Favoritisme",
      "Clientelisme",
      "Corruption",
      "Nepotisme",
    ],
    color: "#f59e0b",
  },
  {
    key: "incertitude",
    nom: "Incertitude",
    nom_complet:
      "Acceptation de l'Incertitude, du Risque et de la Complexite",
    definition:
      "Acceptation de la complexite et du risque, rapport au controle",
    signaux: [
      "Rejet du flou",
      "Panique face a l'inconnu",
    ],
    color: "#14b8a6",
  },
  {
    key: "echec",
    nom: "Droit a l'echec",
    nom_complet:
      "Acceptation du Droit a l'Echec ou a l'Erreur, du Droit a la Reussite et au Bonheur",
    definition: "Tolerance a l'erreur et apprentissage",
    signaux: [
      "Culture du blame",
      "Sanctions excessives",
      "Difficulte a faire remonter les erreurs",
      "Difficulte a faire remonter les problemes",
    ],
    color: "#06b6d4",
  },
  {
    key: "temporalite",
    nom: "Temporalite",
    nom_complet:
      "Temporalite : Concilier Projet Court Terme / Vision a Long Terme ; Rapport au Passe (Poids de la Memoire, de l'Oubli et du Pardon)",
    definition:
      "Vision et projection dans l'avenir, capacite a pardonner",
    signaux: [
      "Gestion court-termiste",
      "Avenir sacrifie",
      "Rechutes de conflits et de violences",
    ],
    color: "#f97316",
  },
];

export const RACINES_DATA = [
  {
    nom: "Peurs",
    description: "Peurs individuelles et collectives, exprimees ou refoulees",
    icon: "AlertTriangle",
  },
  {
    nom: "Croyances",
    description:
      "Convictions profondes qui orientent inconsciemment les comportements",
    icon: "Brain",
  },
  {
    nom: "Valeurs",
    description: "Principes moraux fondamentaux du groupe social",
    icon: "Heart",
  },
  {
    nom: "Normes",
    description:
      "Regles implicites ou explicites de comportement acceptees collectivement",
    icon: "Users",
  },
  {
    nom: "Lois & Regles",
    description: "Cadre legal et reglementaire formel",
    icon: "Scale",
  },
  {
    nom: "Ethique",
    description: "Principes ethiques et deontologiques",
    icon: "Shield",
  },
  {
    nom: "Referentiels culturels",
    description: "Heritages culturels et identitaires",
    icon: "Globe",
  },
];
