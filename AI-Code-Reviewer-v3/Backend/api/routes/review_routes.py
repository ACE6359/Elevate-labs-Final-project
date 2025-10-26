from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from pydantic import BaseModel
from engine.ai_analyzer import analyze_code
from utils.db_utils import save_review
import uuid
import shutil
import os

router = APIRouter()

class ReviewRequest(BaseModel):
    language: str = "python"

@router.post("/file")
async def review_file(file: UploadFile = File(...), language: str = Form("python")):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file uploaded")
    
    # Create temporary folder
    tmp_dir = "/tmp/ai_code_reviewer"
    os.makedirs(tmp_dir, exist_ok=True)
    file_id = str(uuid.uuid4())
    file_path = os.path.join(tmp_dir, f"{file_id}_{file.filename}")
    
    # Save file
    with open(file_path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    # Read code content
    with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
        code_text = f.read()

    # Analyze code
    result = analyze_code(code_text, language=language)

    # Save review in database
    review_id = save_review({
        "id": file_id,
        "filename": file.filename,
        "language": language,
        "analysis": result
    })

    return {"review_id": review_id, "result": result}

@router.post("/text")
async def review_text(code_text: str = Form(...), language: str = Form("python")):
    result = analyze_code(code_text, language=language)
    review_id = save_review({
        "id": str(uuid.uuid4()),
        "filename": None,
        "language": language,
        "analysis": result
    })
    return {"review_id": review_id, "result": result}
