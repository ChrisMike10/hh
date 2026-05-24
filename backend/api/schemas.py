from pydantic import BaseModel
from typing import List, Dict, Any, Optional

# What the frontend (Telegram Bot) sends to the API
class NotePayload(BaseModel):
    text: str
    difficulty: Optional[str] = "standard"

# Responses from the API
class BaseResponse(BaseModel):
    status: str = "success"
    
class SummaryResponse(BaseResponse):
    data: str

class MCQResponse(BaseResponse):
    data: Dict[str, Any] # Will hold our structured JSON from the AI

class FlashcardResponse(BaseResponse):
    data: Dict[str, Any] # Will hold our structured JSON from the AI