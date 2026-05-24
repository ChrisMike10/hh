from aiogram.fsm.state import State, StatesGroup

class StudyFlow(StatesGroup):
    waiting_for_file = State()
    choosing_output_format = State()