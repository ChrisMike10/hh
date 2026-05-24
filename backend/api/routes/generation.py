from fastapi import APIRouter, HTTPException
from backend.api.schemas import NotePayload, SummaryResponse, MCQResponse, FlashcardResponse
from backend.ai.openai_service import OpenAIService

# Group these routes under the /generate prefix
router = APIRouter(prefix="/api/v1/generate", tags=["AI Generation"])

# Initialize our AI service
ai_service = OpenAIService()

@router.post("/summary", response_model=SummaryResponse)
async def generate_summary(payload: NotePayload):
    """Generates a smart summary from extracted text."""
    try:
        summary = await ai_service.generate_summary(payload.text)
        return SummaryResponse(data=summary)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate summary: {str(e)}")

@router.post("/mcqs", response_model=MCQResponse)
async def generate_mcqs(payload: NotePayload):
    """Generates structured multiple-choice questions."""
    try:
        # Expected to return a parsed JSON dictionary
        import json
        mcq_json_str = await ai_service.generate_mcqs(payload.text, payload.difficulty)
        mcq_data = json.loads(mcq_json_str)
        
        return MCQResponse(data=mcq_data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate MCQs: {str(e)}")

@router.post("/flashcards", response_model=FlashcardResponse)
async def generate_flashcards(payload: NotePayload):
    """Generates front/back study flashcards."""
    try:
        import json
        flashcard_str = await ai_service.generate_flashcards(payload.text)
        flashcard_data = json.loads(flashcard_str)
        
        return FlashcardResponse(data=flashcard_data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate flashcards: {str(e)}")