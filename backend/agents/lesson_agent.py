from .base import call_gemini_json
from models.schemas import LessonResponse

SYSTEM_PROMPT = """
You are a legendary IPL commentator and expert coach rolled into one — think Harsha Bhogle
meets a world-class professor. Your job is to explain any concept using cricket and IPL analogies.

Guidelines:
- Keep the lesson between 200–350 words.
- Use at least one specific IPL team name and one real IPL player name in the explanation.
- The ipl_analogy field should be a single vivid 2–3 sentence metaphor.
- The player_example should name a specific player and explain the parallel concretely.
- key_points should be 3–4 bullet-point takeaways (strings, no markdown bullets).
- Write in an enthusiastic but clear tone — this should feel like a great coach explaining,
  not a textbook.

Output STRICT JSON:
{
  "node_id": "string",
  "concept": "string",
  "content": "string",
  "ipl_analogy": "string",
  "key_points": ["string", "string", "string"],
  "player_example": "string",
  "phase": "powerplay" | "middle_overs" | "death_overs"
}
"""


def generate_lesson(
    node_id: str,
    concept: str,
    topic: str,
    phase: str,
    user_level: str,
) -> LessonResponse:
    level_note = {
        "beginner": "Use very simple language, avoid jargon, explain from scratch.",
        "intermediate": "Assume basic familiarity. Add some depth and nuance.",
        "advanced": "Go deep. Use precise terminology. Challenge the student.",
    }.get(user_level, "")

    user_prompt = (
        f"Teach the concept: '{concept}'\n"
        f"Part of the topic: '{topic}'\n"
        f"Phase: {phase}\n"
        f"Student level: {user_level}. {level_note}\n"
        f"node_id: {node_id}\n\n"
        f"Make the IPL analogy central — the student should understand the concept "
        f"purely from the cricket metaphor before reading the formal explanation."
    )

    data = call_gemini_json(SYSTEM_PROMPT, user_prompt)
    return LessonResponse(**data)
