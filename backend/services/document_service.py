import io
import re
from PyPDF2 import PdfReader
from docx import Document

class DocumentService:
    @staticmethod
    def extract_text(file_content: bytes, filename: str) -> str:
        text = ""
        if filename.endswith('.pdf'):
            reader = PdfReader(io.BytesIO(file_content))
            for page in reader.pages:
                text += page.extract_text() + "\n"
        elif filename.endswith('.docx'):
            doc = Document(io.BytesIO(file_content))
            text = "\n".join([para.text for para in doc.paragraphs])
        
        return DocumentService.clean_text(text)

    @staticmethod
    def clean_text(text: str) -> str:
        # 1. Remove excessive whitespace/newlines
        text = re.sub(r'\s+', ' ', text).strip()
        # 2. Basic cleanup for common extraction artifacts
        text = text.replace('\xa0', ' ')  # Non-breaking spaces
        # 3. Limit to roughly 12k characters for MVP safety (~3k tokens)
        # This keeps gpt-4o-mini fast and cheap.
        return text[:12000]