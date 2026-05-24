import os
from openai import AsyncOpenAI
from backend.ai.provider_interface import AIProvider
from backend.ai.prompt_templates import MCQ_PROMPT, SUMMARY_PROMPT

class OpenAIService(AIProvider):
    def __init__(self):
        # Initialize the async client
        self.client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
        self.model = "gpt-4o-mini" # Cost-effective for MVP

    async def generate_mcqs(self, text: str, difficulty: str = "standard") -> dict:
        response = await self.client.chat.completions.create(
            model=self.model,
            messages=[
                {"role": "system", "content": MCQ_PROMPT},
                {"role": "user", "content": f"Generate {difficulty} MCQs for the following text:\n\n{text}"}
            ],
            response_format={ "type": "json_object" }
        )
        return response.choices[0].message.content

    async def generate_summary(self, text: str) -> str:
        response = await self.client.chat.completions.create(
            model=self.model,
            messages=[
                {"role": "system", "content": SUMMARY_PROMPT},
                {"role": "user", "content": f"Summarize this:\n\n{text}"}
            ]
        )
        return response.choices[0].message.content

    async def generate_flashcards(self, text: str) -> list:
        # Implementation for flashcards
        pass