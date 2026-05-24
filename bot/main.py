import asyncio
import os
from dotenv import load_dotenv

load_dotenv()

from aiogram import Bot, Dispatcher
# IMPORT ALL YOUR ROUTERS HERE
from bot.handlers import start, generation, upload, placeholder

async def main():
    bot_token = os.getenv("TELEGRAM_BOT_TOKEN")
    if not bot_token:
        raise ValueError("No TELEGRAM_BOT_TOKEN provided in environment variables.")

    bot = Bot(token=bot_token)
    dp = Dispatcher()

    # REGISTER THEM IN ORDER
    dp.include_router(start.router)
    dp.include_router(upload.router)      # Un-commented this!
    dp.include_router(generation.router)
    
    # Placeholder must be LAST so it only catches leftovers
    dp.include_router(placeholder.router) 

    print("StudyFlow Beta is starting... ⏳")
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())