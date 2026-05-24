import aiohttp
import os
from typing import Dict, Any

class StudyFlowAPIClient:
    def __init__(self):
        # Default to localhost if no environment variable is set
        self.base_url = os.getenv("API_BASE_URL", "http://127.0.0.1:8000/api/v1")

    async def _post(self, endpoint: str, payload: Dict[str, Any]) -> Dict[str, Any]:
        """Helper method to handle async POST requests."""
        async with aiohttp.ClientSession() as session:
            async with session.post(f"{self.base_url}{endpoint}", json=payload) as response:
                response.raise_for_status()
                return await response.json()

    async def generate_summary(self, text: str) -> str:
        """Requests a smart summary from the backend."""
        payload = {"text": text}
        response = await self._post("/generate/summary", payload)
        return response.get("data", "Error generating summary.")

    async def generate_mcqs(self, text: str) -> Dict[str, Any]:
        """Requests structured MCQs from the backend."""
        payload = {"text": text, "difficulty": "standard"}
        response = await self._post("/generate/mcqs", payload)
        return response.get("data", {})
        
    async def generate_flashcards(self, text: str) -> Dict[str, Any]:
        """Requests flashcards from the backend."""
        payload = {"text": text}
        response = await self._post("/generate/flashcards", payload)
        return response.get("data", {})