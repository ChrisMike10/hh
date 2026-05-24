from fastapi import APIRouter, UploadFile, File, BackgroundTasks, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/api/v1")

class SummaryRequest(BaseModel):
    upload_id: str
    user_telegram_id: int

@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    # 1. Save file to /uploads
    # 2. Extract text (OCR / PyPDF2)
    # 3. Clean and chunk text to control token limits
    # 4. Save to DB and generate upload_id
    
    return {
        "upload_id": "uuid-1234",
        "status": "extracted",
        "preview": "Introduction to Telecommunications..." # First 50 chars for UI validation
    }

@router.post("/study/summary")
async def generate_summary(req: SummaryRequest):
    # For Week 1 MVP, we can keep this synchronous if it's fast (gpt-4o-mini is lightning fast),
    # or use background tasks if we implement a polling/webhook system. 
    # Let's assume a fast synchronous flow for the vertical slice to validate quality first.
    
    # 1. Fetch extracted text from DB using upload_id
    # 2. Truncate/Chunk if it exceeds max tokens
    # 3. Pass to AI Service
    
    summary_result = await ai_service.generate_summary(extracted_text)
    
    # 4. Save JSONB result to DB
    
    return {
        "upload_id": req.upload_id,
        "material_type": "summary",
        "content": summary_result
    }