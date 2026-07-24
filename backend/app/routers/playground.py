from fastapi import APIRouter
from app import schemas, code_runner
router = APIRouter(prefix="/api", tags=["Playground"])


@router.post("/run", response_model=schemas.RunCodeResponse)
def run_code(payload: schemas.RunCodeRequest):
    """Run a small piece of Python code and return the console output + what Pixel should say."""
    result = code_runner.run_python_code(payload.code)
    return schemas.RunCodeResponse(output=result["output"], mascot_line=result["mascot_line"])
