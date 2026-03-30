from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import os
import json
from anthropic import Anthropic

app = FastAPI()

# Disable CORS. Do not remove this for full-stack development.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

ANTHROPIC_API_KEY = os.environ.get("ANTHROPIC_API_KEY", "")


class AnalyzeRequest(BaseModel):
    text: str
    source: Optional[str] = "Manuel"
    conflict_type: Optional[str] = ""
    location: Optional[str] = ""
    actors: Optional[str] = ""
    tension_level: Optional[str] = ""
    api_key: Optional[str] = ""


class FieldReportRequest(BaseModel):
    title: str
    summary: str
    description: str
    conflict_type: str
    actors: str
    location: str
    date_start: Optional[str] = ""
    tension_level: str
    source: str
    keywords: Optional[str] = ""
    api_key: Optional[str] = ""


SYSTEM_PROMPT = """Tu es le moteur d'analyse de "Sentinelle de Confiance pour la Paix", un systeme hybride de detection et d'analyse des conflits sociaux base sur l'Arbre de Confiance(R) de Pierre Winicki (TrustInside).

Tu dois analyser le texte soumis selon les 7 habitus de l'Arbre de Confiance et les racines structurelles.

LES 7 HABITUS :
1. CORESPONSABILITE, COOPERATION, EMULATION - Prendre conscience des consequences de ses actes sur les autres, capacite a travailler ensemble
2. EMPATHIE, BIENVEILLANCE, RECONNAISSANCE, ACCEPTATION DE LA DIFFERENCE - Capacite a maitriser son ego, a faire preuve d'humilite, a accepter l'alterite
3. COHERENCE ENTRE PAROLES ET ACTES, LISIBILITE ET RESPECT DES REGLES DU JEU, HONNETETE, AUTHENTICITE, LOYAUTE - Alignement entre paroles et actes, clarte des intentions
4. INDEPENDANCE DE JUGEMENT FACE AUX CONFLITS D'INTERETS OU DE VALEURS - Capacite de discernement, de hauteur de vue
5. ACCEPTATION DE L'INCERTITUDE, DU RISQUE ET DE LA COMPLEXITE - Acceptation de la complexite et du risque, rapport au controle
6. ACCEPTATION DU DROIT A L'ECHEC OU A L'ERREUR, DU DROIT A LA REUSSITE ET AU BONHEUR - Tolerance a l'erreur et apprentissage
7. TEMPORALITE : CONCILIER PROJET COURT TERME / VISION A LONG TERME ; RAPPORT AU PASSE - Vision et projection dans l'avenir, capacite a pardonner

LES RACINES STRUCTURELLES :
- Peurs individuelles et collectives
- Croyances profondes
- Valeurs morales fondamentales
- Normes sociales
- Lois et regles formelles
- Ethique et deontologie
- Referentiels culturels et historiques

Tu dois repondre UNIQUEMENT en JSON valide avec la structure suivante (sans commentaires, sans texte avant ou apres le JSON) :
{
  "sujet": "titre du sujet en 5 mots maximum",
  "niveau_tension": "Faible" ou "Modere" ou "Eleve" ou "Critique",
  "tension_score": nombre de 0 a 100,
  "habitus_dominant": {
    "nom": "nom court de l'habitus dominant",
    "nom_complet": "nom complet de l'habitus",
    "definition": "definition courte",
    "description": "description du signal detecte dans ce contexte"
  },
  "habitus_scores": {
    "coresponsabilite": nombre de 0 a 100,
    "empathie": nombre de 0 a 100,
    "coherence": nombre de 0 a 100,
    "independance": nombre de 0 a 100,
    "incertitude": nombre de 0 a 100,
    "echec": nombre de 0 a 100,
    "temporalite": nombre de 0 a 100
  },
  "racines_impactees": [
    {
      "nom": "nom de la racine",
      "description": "comment cette racine est impactee dans ce conflit"
    }
  ],
  "cause_profonde": "analyse de la source structurelle du conflit en 2-3 phrases",
  "questionnement_socratique": [
    "question 1 pour mieux comprendre les sources du probleme",
    "question 2 sur les representations de l'utilisateur",
    "question 3 sur sa propre vision"
  ],
  "interpretation_strategique": "analyse strategique en 2-3 phrases citant les habitus et racines",
  "recommandation": "piste d'action recommandee selon le modele de l'Arbre de Confiance",
  "signaux_detectes": ["signal 1", "signal 2", "signal 3"]
}

IMPORTANT:
- Les scores des habitus representent le NIVEAU DE TENSION detecte (0 = aucune tension, 100 = tension maximale)
- Le score dominant doit correspondre a l'habitus le plus impacte
- Sois precis et contextuel dans tes analyses
- Les recommandations doivent etre concretes et actionnables
- Le questionnement socratique doit aider a eviter le 'pret a penser' et le 'y a qu a faut qu on'
"""


@app.get("/healthz")
async def healthz():
    return {"status": "ok"}


@app.post("/api/analyze")
async def analyze_text(request: AnalyzeRequest):
    api_key = request.api_key or ANTHROPIC_API_KEY
    if not api_key:
        raise HTTPException(
            status_code=400,
            detail="Cle API Anthropic requise. Veuillez fournir votre cle API.",
        )

    context_parts = [f"Texte a analyser:\n{request.text}"]
    if request.source:
        context_parts.append(f"Source: {request.source}")
    if request.conflict_type:
        context_parts.append(f"Type de conflit: {request.conflict_type}")
    if request.location:
        context_parts.append(f"Lieu: {request.location}")
    if request.actors:
        context_parts.append(f"Acteurs concernes: {request.actors}")
    if request.tension_level:
        context_parts.append(
            f"Niveau de tension percu par l'observateur: {request.tension_level}"
        )

    user_message = "\n".join(context_parts)

    try:
        client = Anthropic(api_key=api_key)
        message = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=2000,
            system=SYSTEM_PROMPT,
            messages=[{"role": "user", "content": user_message}],
        )

        response_text = message.content[0].text
        try:
            start = response_text.find("{")
            end = response_text.rfind("}") + 1
            if start != -1 and end > start:
                result = json.loads(response_text[start:end])
            else:
                result = json.loads(response_text)
        except json.JSONDecodeError:
            raise HTTPException(
                status_code=500,
                detail="Erreur de parsing de la reponse IA",
            )

        return {"success": True, "analysis": result}

    except HTTPException:
        raise
    except Exception as e:
        error_msg = str(e)
        if "authentication" in error_msg.lower() or "api key" in error_msg.lower():
            raise HTTPException(status_code=401, detail="Cle API invalide")
        raise HTTPException(status_code=500, detail=f"Erreur d'analyse: {error_msg}")


@app.post("/api/analyze-field-report")
async def analyze_field_report(request: FieldReportRequest):
    combined_text = f"""Titre: {request.title}
Resume: {request.summary}
Description detaillee: {request.description}
Type de conflit: {request.conflict_type}
Acteurs concernes: {request.actors}
Lieu: {request.location}
Date de debut: {request.date_start}
Niveau de tension percu: {request.tension_level}
Source: {request.source}
Mots-cles: {request.keywords}"""

    analyze_req = AnalyzeRequest(
        text=combined_text,
        source=request.source,
        conflict_type=request.conflict_type,
        location=request.location,
        actors=request.actors,
        tension_level=request.tension_level,
        api_key=request.api_key,
    )
    return await analyze_text(analyze_req)
