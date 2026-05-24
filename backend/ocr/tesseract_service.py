import pytesseract
from PIL import Image, ImageFilter
import io

def process_image(image_bytes: bytes) -> str:
    """
    Takes raw image bytes, optimizes the image for reading, 
    and extracts text using Tesseract OCR.
    """
    try:
        # Load image from bytes
        image = Image.open(io.BytesIO(image_bytes))
        
        # Pre-processing for better OCR accuracy
        # Convert to grayscale
        image = image.convert('L')
        # Apply a slight sharpening filter to make text pop
        image = image.filter(ImageFilter.SHARPEN)
        
        # Extract text
        extracted_text = pytesseract.image_to_string(image)
        
        # Clean up the text (remove excessive empty lines)
        cleaned_text = "\n".join([line.strip() for line in extracted_text.splitlines() if line.strip()])
        
        return cleaned_text
        
    except Exception as e:
        print(f"OCR Error: {e}")
        return "Error extracting text. Please ensure the image is clear and well-lit."