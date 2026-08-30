from fastapi import APIRouter
from app import schemas, code_runner, ai_helper
router = APIRouter(prefix="/api", tags=["Playground"])


@router.post("/run", response_model=schemas.RunCodeResponse)
def run_code(payload: schemas.RunCodeRequest):
    """Run a small piece of Python code and return the console output + what Pixel should say."""
    result = code_runner.run_python_code(payload.code)
    return schemas.RunCodeResponse(output=result["output"], mascot_line=result["mascot_line"])


@router.post("/hint", response_model=schemas.HintResponse)
def get_hint(payload: schemas.HintRequest):
    """
    Ask Pixel (Gemini) for a kid-friendly explanation + nudge — never the
    fixed code outright. Falls back to a rule-based hint automatically if
    GEMINI_API_KEY isn't configured or the API call fails, so this endpoint
    always returns something useful.
    """
    result = ai_helper.get_code_hint(
        code=payload.code, output_lines=payload.output, error_message=payload.error
    )
    return schemas.HintResponse(**result)
