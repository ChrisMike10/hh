from abc import ABC, abstractmethod
from typing import Dict, Any

class AIProvider(ABC):
    """
    Abstract interface for all AI providers to ensure seamless switching 
    between OpenAI, Gemini, Claude, etc.
    """
    
    @abstractmethod
    async def generate_mcqs(self, text: str, difficulty: str = "standard") -> Dict[str, Any]:
        pass

    @abstractmethod
    async def generate_summary(self, text: str) -> str:
        pass

    @abstractmethod
    async def generate_flashcards(self, text: str) -> list[Dict[str, str]]:
        pass