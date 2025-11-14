# backend/app/ai.py
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import os
import requests

router = APIRouter()

class AISummaryRequest(BaseModel):
    allocation: dict
    horizon: int
    expected_final: float
    median_final: float
    p10_final: float
    p90_final: float
    goal: str = "Goal"

# IMPORTANT: put your Gemini/LLM key in backend/.env as GEMINI_API_KEY
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")  # set this in .env
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "models/text-bison-001")  # example

@router.post("/summary")
async def ai_summary(req: AISummaryRequest):
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="AI key not configured")

    prompt = f"""
You are a professional financial advisor. A user has a plan:
Goal: {req.goal}
Horizon: {req.horizon} years
Allocation: Equity {req.allocation.get('equity')}%, Bonds {req.allocation.get('bonds')}%
Expected final (mean): {req.expected_final:.2f}
Median final: {req.median_final:.2f}
10th percentile: {req.p10_final:.2f}
90th percentile: {req.p90_final:.2f}

Provide:
1) Short, plain-language summary (3–5 sentences).
2) Key actionable suggestions (3 bullet points).
3) One risk note.
Use simple words the user can understand.
"""

    # Example: call Google Generative API (adjust according to up-to-date docs)
    # This is a template; confirm endpoints/headers for your provider.
    url = f"https://generativelanguage.googleapis.com/v1beta2/{GEMINI_MODEL}:generateText"
    headers = {"Authorization": f"Bearer {GEMINI_API_KEY}", "Content-Type": "application/json"}
    payload = {
        "prompt": {"text": prompt},
        "temperature": 0.2,
        "maxOutputTokens": 500,
    }

    try:
        resp = requests.post(url, headers=headers, json=payload, timeout=20)
        resp.raise_for_status()
        data = resp.json()
        # Extract text (depends on provider)
        text = data.get("candidates", [{}])[0].get("output", "") or data.get("output", {}).get("text", "")
        return {"summary": text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI call failed: {str(e)}")
