from aiogram import Router
from aiogram.filters import CommandStart
from aiogram.types import Message
from bot.keyboards.main_menu import get_main_menu_keyboard

router = Router()

@router.message(CommandStart())
async def cmd_start(message: Message):
    """Handles the /start command and displays the main menu."""
    
    welcome_text = (
        "Welcome to StudyFlow Beta 👋\n\n"
        "Turn your lecture notes into:\n"
        "✅ Quizzes\n"
        "✅ Flashcards\n"
        "✅ Smart Summaries\n"
        "✅ Exam Practice\n\n"
        "Upload your materials and study smarter."
    )
    
    await message.answer(
        text=welcome_text,
        reply_markup=get_main_menu_keyboard()
    )