import os
import io
from dotenv import load_dotenv

# Load environment variables FIRST
load_dotenv()

# Added HTTPException here!
from fastapi import FastAPI, UploadFile, File, HTTPException 
from backend.ocr.tesseract_service import process_image

# This router already contains all our AI logic and OpenAIService!
from backend.api.routes import generation 

app = FastAPI(
    title="StudyFlow Beta Backend",
    description="API engine for the StudyFlow Telegram Bot",
    version="1.0.0"
)

# Include our generation routes (This handles /summary, /mcqs, /flashcards)
app.include_router(generation.router)

@app.get("/")
async def health_check():
    """Simple health check endpoint."""
    return {"status": "online", "message": "StudyFlow API is running smoothly."}

@app.post("/api/v1/process-note")
async def process_note_upload(file: UploadFile = File(...)):
    extracted_text = ""
    
    try:
        # Read the file into memory once
        content = await file.read()
        
        if file.content_type in ["image/jpeg", "image/png"]:
            extracted_text = process_image(content)
            
        elif file.content_type == "application/pdf":
            # Use io.BytesIO to treat the raw bytes like a file
            pdf_stream = io.BytesIO(content)
            pdf_reader = PyPDF2.PdfReader(pdf_stream)
            
            text_parts = []
            for page in pdf_reader.pages:
                page_text = page.extract_text()
                if page_text:
                    text_parts.append(page_text)
            
            extracted_text = "\n".join(text_parts)
        
        else:
            # Fallback for .txt files
            if file.filename.endswith('.txt'):
                extracted_text = content.decode("utf-8")
            else:
                raise HTTPException(status_code=400, detail="Unsupported file format.")
            
        if not extracted_text.strip():
            raise HTTPException(status_code=400, detail="The file appears to be empty or unreadable.")
            
        return {"status": "success", "extracted_text": extracted_text}

    except Exception as e:
        # This will print the actual error to your Uvicorn console so you can see it
        print(f"BACKEND ERROR: {e}")
        raise HTTPException(status_code=500, detail=str(e))