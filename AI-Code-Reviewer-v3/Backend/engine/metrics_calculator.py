from radon.complexity import cc_visit
from radon.metrics import mi_visit
from radon.raw import analyze

def calculate_metrics(code_text: str, language: str = "python"):
    """
    Compute static code metrics: cyclomatic complexity, maintainability, LOC
    """
    if language.lower() != "python":
        return {"note": "Only Python static metrics implemented"}

    try:
        # Cyclomatic complexity
        cc = cc_visit(code_text)
        complexity = [{"name": c.name, "complexity": c.complexity, "lineno": c.lineno} for c in cc]

        # Maintainability index
        mi = mi_visit(code_text, True)

        # Raw metrics
        raw = analyze(code_text)

        return {
            "radon_mi": mi,
            "raw_metrics": {
                "loc": raw.loc,
                "lloc": raw.lloc,
                "sloc": raw.sloc,
                "comments": raw.comments,
                "multi": raw.multi
            },
            "cyclomatic": complexity
        }
    except Exception as e:
        return {"error": str(e)}
