from pydantic import BaseModel
from typing import Optional, Dict, Any

class ReviewModel(BaseModel):
    id: str
    filename: Optional[str] = None
    language: str
    analysis: Dict[str, Any]
