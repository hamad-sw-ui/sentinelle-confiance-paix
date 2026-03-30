# Sentinelle de Confiance pour la Paix

Systeme hybride de detection et d'analyse des conflits sociaux, base sur l'Arbre de Confiance de Pierre Winicki (TrustInside).

## Presentation

**Sentinelle de Confiance pour la Paix** est un outil d'intelligence artificielle qui permet de :

- Detecter automatiquement les signaux faibles de conflits sociaux sur les plateformes numeriques
- Collecter des informations terrain via un formulaire structure
- Analyser les tensions selon les **7 habitus** de l'Arbre de Confiance
- Identifier les **racines structurelles** des conflits (croyances, valeurs, normes, lois, ethique, culture)
- Generer des **recommandations d'action concretes** pour prevenir ou resoudre les conflits

## Architecture

```
sentinelle-confiance/
  backend/       # FastAPI - Proxy API Anthropic securise
  frontend/      # React + TypeScript + Tailwind CSS
```

### Stack technique

| Composant    | Technologie                          |
|-------------|--------------------------------------|
| Frontend    | React + TypeScript + Tailwind CSS    |
| Moteur IA   | API Anthropic (Claude Sonnet)        |
| Backend     | FastAPI (proxy API securise)         |
| Persistance | localStorage (donnees utilisateur)   |
| Polices     | Google Fonts (Space Mono, Syne)      |

## Modules

1. **Analyser** - Analyse de texte provenant de reseaux sociaux, medias ou autres sources
2. **Signaler un cas** - Formulaire terrain structure pour les situations non numerisees
3. **Tableau de bord** - Vue centralisee avec compteurs, radar et liste des conflits
4. **7 Habitus** - Reference complete du modele de l'Arbre de Confiance
5. **Exemples** - 8 cas pre-analyses accessibles sans cle API

## Installation

### Backend

```bash
cd backend
poetry install
poetry run fastapi dev app/main.py
```

Le serveur demarre sur http://localhost:8000

### Frontend

```bash
cd frontend
npm install
npm run dev
```

L'application demarre sur http://localhost:5173

### Configuration

Creez un fichier `.env` dans le dossier `frontend/` :

```
VITE_API_URL=http://localhost:8000
```

Pour l'analyse IA, vous aurez besoin d'une cle API Anthropic que vous pouvez saisir directement dans l'interface.

## Les 7 Habitus

1. **Coresponsabilite, Cooperation, Emulation**
2. **Empathie, Bienveillance, Reconnaissance**
3. **Coherence entre Paroles et Actes, Honnetete**
4. **Independance de Jugement**
5. **Acceptation de l'Incertitude et de la Complexite**
6. **Droit a l'Echec et a la Reussite**
7. **Temporalite : Court Terme / Long Terme**

## Niveaux de risque

| Niveau   | Description                          | Action                          |
|----------|--------------------------------------|---------------------------------|
| Faible   | Tensions legeres, dialogue maintenu  | Surveillance passive            |
| Modere   | Tensions notables, risque de blocage | Dialogue preventif recommande   |
| Eleve    | Conflit declare, mefiance forte      | Mediation urgente a initier     |
| Critique | Rupture de confiance, risque violence| Intervention immediate requise  |

## Fondement theorique

Base sur l'Arbre de Confiance developpe par **Pierre Winicki**, President de TrustInside et auteur de "Le chemin de la confiance" (Presses de l'UCAC, 2024).

**Porteurs du projet** : Pierre Winicki et Abdoulaye Bouba / Catharsis

## Licence

Prototype fonctionnel - Phase de developpement avance
