from aiogram import Router, F, Bot
from aiogram.types import Message, CallbackQuery, InlineKeyboardMarkup, InlineKeyboardButton
from aiogram.fsm.context import FSMContext
from bot.states.upload_states import StudyFlow
from bot.services.api_client import StudyFlowAPIClient

router = Router()

# Initialize the API Client here so it's accessible to all handlers in this file
api_client = StudyFlowAPIClient()

@router.callback_query(F.data == "menu_upload")
async def cmd_upload_start(callback: CallbackQuery, state: FSMContext):
    await callback.answer() 
    await callback.message.answer(
        "Send your lecture note as:\n\n"
        "📄 PDF\n"
        "🖼️ Image or Screenshot\n"
        "📝 Text file"
    )
    await state.set_state(StudyFlow.waiting_for_file)

@router.message(StudyFlow.waiting_for_file, F.document | F.photo)
async def handle_file_upload(message: Message, state: FSMContext, bot: Bot):
    processing_msg = await message.answer("Processing your material… ⏳")
    
    try:
        # 1. Detect file type
        if message.document:
            file_id = message.document.file_id
            file_name = message.document.file_name
            mime_type = message.document.mime_type
        elif message.photo:
            file_id = message.photo[-1].file_id 
            file_name = "image.jpg"
            mime_type = "image/jpeg"
        else:
            await processing_msg.edit_text("Unsupported file type.")
            return

        # 2. Download from Telegram
        file_info = await bot.get_file(file_id)
        file_bytes_io = await bot.download_file(file_info.file_path)
        file_bytes = file_bytes_io.read()

        # 3. Send to FastAPI Backend
        # We use the 'api_client' initialized above
        extracted_text = await api_client.upload_document(file_bytes, file_name, mime_type)
        
        if not extracted_text or not extracted_text.strip():
            await processing_msg.edit_text("I couldn't read any text from that file. Please try a clearer document.")
            return

        # 4. Save the real text to state
        await state.update_data(extracted_text=extracted_text)
        
        # 5. Build the generation menu
        keyboard = InlineKeyboardMarkup(inline_keyboard=[
            [InlineKeyboardButton(text="🧠 MCQs", callback_data="menu_mcq"),
             InlineKeyboardButton(text="📚 Summary", callback_data="menu_summary")],
            [InlineKeyboardButton(text="🎯 Flashcards", callback_data="menu_flashcards"),
             InlineKeyboardButton(text="💡 Explain Topic", callback_data="menu_explain")]
        ])
        
        await processing_msg.delete()
        await message.answer("File processed! What would you like to generate?", reply_markup=keyboard)
        await state.set_state(StudyFlow.choosing_output_format)
        
    except Exception as e:
        # This will print the specific error to your terminal for debugging
        print(f"Upload error: {e}")
        await processing_msg.edit_text("Something went wrong while reading your file. Please try again.")