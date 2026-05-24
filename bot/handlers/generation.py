from aiogram import Router, F
from aiogram.types import CallbackQuery
from aiogram.fsm.context import FSMContext
from bot.services.api_client import StudyFlowAPIClient

router = Router()
api_client = StudyFlowAPIClient()

@router.callback_query(F.data == "menu_summary")
async def handle_generate_summary(callback: CallbackQuery, state: FSMContext):
    # 1. Acknowledge the button tap immediately (stops the loading animation on the button)
    await callback.answer("Generating Smart Summary...")
    
    # 2. Show a calm loading state
    loading_msg = await callback.message.answer("Condensing your notes… ⏳")
    
    # 3. Retrieve the text we saved in the state during the upload phase
    user_data = await state.get_data()
    note_text = user_data.get("extracted_text", "No text found. Please upload again.")
    
    # 4. Call our FastAPI backend
    try:
        summary_result = await api_client.generate_summary(note_text)
        await loading_msg.delete()
        
        # Send the final academic output
        await callback.message.answer(f"📚 **Smart Summary**\n\n{summary_result}")
        
        # Clear the state to start fresh
        await state.clear()
        
    except Exception as e:
        await loading_msg.edit_text("Something went wrong while generating your summary. Please try again.")

@router.callback_query(F.data == "menu_mcq")
async def handle_generate_mcqs(callback: CallbackQuery, state: FSMContext):
    await callback.answer("Drafting quiz questions...")
    loading_msg = await callback.message.answer("Generating your quiz… ⏳")
    
    user_data = await state.get_data()
    note_text = user_data.get("extracted_text", "")
    
    try:
        mcq_data = await api_client.generate_mcqs(note_text)
        await loading_msg.delete()
        
        # For MVP, we will format the JSON into a readable text message
        topic = mcq_data.get("topic", "Quiz")
        questions = mcq_data.get("questions", [])
        
        response_text = f"🧠 **Quiz: {topic}**\n\n"
        for i, q in enumerate(questions, 1):
            response_text += f"**{i}. {q['question']}**\n"
            for key, val in q['options'].items():
                response_text += f"{key}) {val}\n"
            response_text += f"\n💡 *Answer: {q['correct_answer']}* - {q['explanation']}\n\n"
            
        await callback.message.answer(response_text)
        await state.clear()
        
    except Exception as e:
        await loading_msg.edit_text("We couldn't generate the quiz at this time.")