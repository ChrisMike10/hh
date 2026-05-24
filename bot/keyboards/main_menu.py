from aiogram.types import InlineKeyboardMarkup, InlineKeyboardButton

def get_main_menu_keyboard() -> InlineKeyboardMarkup:
    """Creates the primary inline keyboard for StudyFlow Beta."""
    keyboard = InlineKeyboardMarkup(inline_keyboard=[
        # Row 1: Primary Call to Action
        [InlineKeyboardButton(text="📤 Upload Note", callback_data="menu_upload")],
        
        # Row 2: Core Generation Tools
        [
            InlineKeyboardButton(text="🧠 Generate Quiz", callback_data="menu_quiz"),
            InlineKeyboardButton(text="📚 Smart Summary", callback_data="menu_summary")
        ],
        
        # Row 3: Secondary Study Tools
        [
            InlineKeyboardButton(text="🎯 Flashcards", callback_data="menu_flashcards"),
            InlineKeyboardButton(text="📝 CBT Practice", callback_data="menu_cbt")
        ],
        
        # Row 4: Account & Management
        [
            InlineKeyboardButton(text="👤 My Materials", callback_data="menu_materials"),
            InlineKeyboardButton(text="⚙️ Settings", callback_data="menu_settings")
        ],
        
        # Row 5: Community & Premium
        [
            InlineKeyboardButton(text="📢 Join Community", url="https://t.me/StudyFlowBeta"),
            InlineKeyboardButton(text="💎 Premium", callback_data="menu_premium")
        ]
    ])
    return keyboard