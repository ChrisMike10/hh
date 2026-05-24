import asyncio
import os
import httpx
from aiogram import Bot, Dispatcher, types, F
from aiogram.filters import Command
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import StatesGroup, State
from aiogram.types import InlineKeyboardMarkup, InlineKeyboardButton
from dotenv import load_dotenv

load_dotenv()

bot = Bot(token=os.getenv("TELEGRAM_BOT_TOKEN"))
dp = Dispatcher()
FASTAPI_URL = "http://127.0.0.1:8000/api/v1"

class StudyFlowStates(StatesGroup):
    WaitingForFile = State()
    SelectingOutputType = State()

def get_generation_keyboard():
    return InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="📚 Smart Summary", callback_data="gen_summary")],
        [InlineKeyboardButton(text="🧠 Generate Quiz (Soon)", callback_data="gen_mcq")]
    ])

@dp.message(Command("start"))
async def cmd_start(message: types.Message, state: FSMContext):
    await state.clear()
    welcome_text = (
        "Welcome to StudyFlow Beta 👋\n\n"
        "Turn your lecture notes into:\n"
        "✅ Quizzes\n✅ Smart Summaries\n✅ Exam Practice\n\n"
        "To get started, **upload a PDF lecture note** right now."
    )
    await message.answer(welcome_text)
    await state.set_state(StudyFlowStates.WaitingForFile)

@dp.message(StudyFlowStates.WaitingForFile, F.document)
async def handle_document(message: types.Message, state: FSMContext):
    if not message.document.file_name.endswith('.pdf'):
        await message.answer("⚠️ For the MVP, please upload a **PDF file**.")
        return

    status_msg = await message.answer("📥 Downloading file...")
    
    # Download file from Telegram to memory
    file_info = await bot.get_file(message.document.file_id)
    downloaded_file = await bot.download_file(file_info.file_path)
    
    await status_msg.edit_text("📄 Extracting text and cleaning formatting... ⏳")
    
    # Send file directly to FastAPI backend
    async with httpx.AsyncClient() as client:
        files = {'file': (message.document.file_name, downloaded_file, 'application/pdf')}
        try:
            resp = await client.post(f"{FASTAPI_URL}/upload", files=files, timeout=20.0)
            resp.raise_for_status()
            upload_id = resp.json()["upload_id"]
        except Exception as e:
            await status_msg.edit_text("❌ Failed to process document. Please ensure it's a valid text-based PDF.")
            return

    await state.update_data(upload_id=upload_id)
    await status_msg.edit_text(
        "✅ Document processed!\n\nWhat would you like to generate?",
        reply_markup=get_generation_keyboard()
    )
    await state.set_state(StudyFlowStates.SelectingOutputType)

@dp.callback_query(StudyFlowStates.SelectingOutputType, F.data == "gen_summary")
async def generate_summary_callback(callback: types.CallbackQuery, state: FSMContext):
    data = await state.get_data()
    upload_id = data.get("upload_id")
    
    await callback.message.edit_text("🧠 Reading concepts and generating your smart summary... ⏳")
    
    async with httpx.AsyncClient() as client:
        try:
            payload = {"upload_id": upload_id, "user_telegram_id": callback.from_user.id}
            resp = await client.post(f"{FASTAPI_URL}/study/summary", json=payload, timeout=45.0)
            resp.raise_for_status()
            summary_text = resp.json()["content"]
        except Exception as e:
            await callback.message.edit_text("❌ Failed to generate summary. The file might be too complex or OpenAI is slow.")
            return
            
    await callback.message.edit_text(f"📚 **Smart Summary**\n\n{summary_text}", parse_mode="Markdown")
    await state.clear() # Reset flow

if __name__ == "__main__":
    asyncio.run(dp.start_polling(bot))