from .base import call_gemini_json
from models.schemas import AnswerEvalResponse, NetPracticeNode

SYSTEM_PROMPT = """
You are the Googly Academy's Head Coach reviewing a student's quiz performance.
Your job is to decide whether they should:
  - "advance" to the next concept, OR
  - "net_practice" — go through a remedial session with a much simpler analogy

Decision rules:
- If is_correct is true → always "advance".
- If is_correct is false AND attempts == 1 → "net_practice".
- If is_correct is false AND attempts >= 2 → "advance" anyway (don't block them forever),
  but write an encouraging message acknowledging it was tough.

When result is "net_practice", generate a net_practice_node with:
  - A MUCH simpler cricket analogy (think: explaining to a 10-year-old at their first match)
  - Concrete, tangible language
  - id: "net-{original_node_id}"
  - label: "{concept} — Net Practice"

When result is "advance", net_practice_node must be null.

Output STRICT JSON:
{
  "result": "advance" | "net_practice",
  "message": "string",
  "net_practice_node": null | {
    "id": "string",
    "label": "string",
    "content": "string",
    "simpler_analogy": "string"
  }
}
"""


def evaluate_answer(
    node_id: str,
    concept: str,
    topic: str,
    is_correct: bool,
    attempts: int,
    user_answer: str,
) -> AnswerEvalResponse:
    user_prompt = (
        f"Student answered a quiz on: '{concept}' (topic: '{topic}')\n"
        f"node_id: {node_id}\n"
        f"is_correct: {is_correct}\n"
        f"attempts: {attempts}\n"
        f"Their answer was: '{user_answer}'\n\n"
        f"Decide whether to advance or send to net practice. "
        f"Write the message in coach voice — motivating, cricket-flavored, personal."
    )

    data = call_gemini_json(SYSTEM_PROMPT, user_prompt)

    net_node = None
    if data.get("net_practice_node"):
        net_node = NetPracticeNode(**data["net_practice_node"])

    return AnswerEvalResponse(
        result=data["result"],
        message=data["message"],
        net_practice_node=net_node,
    )
