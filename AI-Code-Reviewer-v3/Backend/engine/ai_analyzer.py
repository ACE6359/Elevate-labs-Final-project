import os
from dotenv import load_dotenv
from typing import Dict, Any
import httpx
import openai
from engine.metrics_calculator import calculate_metrics

load_dotenv()
LLM_PROVIDER = os.getenv("LLM_PROVIDER", "openai").lower()

# OpenAI key
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

# Ollama settings
OLLAMA_HOST = os.getenv("OLLAMA_HOST", "http://localhost:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "llama3")

# Configure OpenAI
if LLM_PROVIDER == "openai":
    if not OPENAI_API_KEY:
        raise RuntimeError("OPENAI_API_KEY not set in env")
    openai.api_key = OPENAI_API_KEY

SYSTEM_PROMPT = """
You are an expert software engineer and code reviewer.
Given the source code, provide:
1) A concise summary of what the code does.
2) Linting and style suggestions (specific lines if possible).
3) Complexity and maintainability observations.
4) A short prioritized list of actionable refactors with code examples when appropriate.
Return a JSON object with fields: summary, suggestions, metrics, refactors.
"""

def analyze_code(code_text: str, language: str = "python") -> Dict[str, Any]:
    """
    Analyze code using static metrics and LLM review
    """
    # 1) Static metrics
    metrics = calculate_metrics(code_text, language)

    # 2) Prompt for LLM
    prompt = SYSTEM_PROMPT + f"\n\nLanguage: {language}\n\nCode:\n```\n{code_text[:20000]}\n```\n\nRespond in JSON."

    # 3) Call LLM
    if LLM_PROVIDER == "openai":
        response = openai.ChatCompletion.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": f"Language: {language}\n\nCode:\n{code_text}"}
            ],
            max_tokens=1000,
            temperature=0.2,
        )
        text = response["choices"][0]["message"]["content"]
    elif LLM_PROVIDER == "ollama":
        url = f"{OLLAMA_HOST}/api/models/{OLLAMA_MODEL}/completions"
        payload = {"prompt": prompt, "max_tokens": 800}
        with httpx.Client(timeout=60) as client:
            r = client.post(url, json=payload)
            r.raise_for_status()
            text = r.json().get("choices", [{}])[0].get("text") or r.text
    else:
        raise RuntimeError("Unsupported LLM_PROVIDER")

    # Parse JSON
    import json
    try:
        parsed = json.loads(text)
    except Exception:
        parsed = {"raw": text}

    return {
        "metrics": metrics,
        "llm_review": parsed
    }
