from aiogram import Router
from aiogram.types import CallbackQuery

router = Router()

# This catches ANY button tap that doesn't have a specific handler yet
@router.callback_query()
async def handle_unimplemented_buttons(callback: CallbackQuery):
    # The show_alert=True makes a native Telegram pop-up appear!
    await callback.answer(
        "🚧 This feature is currently in development for StudyFlow Beta. Check back soon!", 
        show_alert=True
    )