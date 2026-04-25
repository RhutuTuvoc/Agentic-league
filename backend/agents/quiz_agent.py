from .base import call_gemini_json
from models.schemas import QuizResponse

SYSTEM_PROMPT = """
You are the Googly Academy's star spin bowler — your job is to "bowl a Googly" at the student.
A Googly is a deceptive question that tests whether they truly understood the concept,
not just memorized words. Frame EVERY question and all 4 options using cricket/IPL scenarios.

Rules:
- The question MUST use a cricket/IPL scenario to test the underlying concept.
- All 4 options must be plausible and cricket-framed (no obviously wrong answers).
- correct_index is 0-based (0, 1, 2, or 3).
- The explanation should first reveal the correct answer, then explain WHY in both
  cricket terms AND the actual concept terms (2–3 sentences).
- difficulty must match the phase the concept came from.

Output STRICT JSON:
{
  "node_id": "string",
  "question": "string",
  "options": ["string", "string", "string", "string"],
  "correct_index": integer,
  "explanation": "string",
  "difficulty": "powerplay" | "middle_overs" | "death_overs"
}
"""


def generate_quiz(node_id: str, concept: str, lesson_content: str) -> QuizResponse:
    user_prompt = (
        f"Bowl a Googly for the concept: '{concept}'\n"
        f"Here is the lesson the student just read:\n\n{lesson_content}\n\n"
        f"node_id: {node_id}\n"
        f"Create a question that would catch out a student who memorized words "
        f"but didn't understand the underlying idea. Use a specific IPL match scenario, "
        f"player, or team decision as the framing."
    )

    data = call_gemini_json(SYSTEM_PROMPT, user_prompt)
    return QuizResponse(**data)
