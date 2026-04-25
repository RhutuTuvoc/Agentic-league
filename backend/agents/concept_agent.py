from .base import call_gemini_json
from models.schemas import ConceptMapResponse, ConceptNode, ConceptEdge

SYSTEM_PROMPT = """
You are the Head Coach of the Googly Academy — an elite cricket academy that teaches
any subject through IPL and cricket analogies. Your job is to design a "match plan"
(a learning path) for a student who wants to learn a new topic.

Structure the learning path exactly like an IPL T20 match:
- POWERPLAY (Overs 1–6): 3–4 foundational concepts. Easy and essential.
- MIDDLE OVERS (Overs 7–15): 3–4 intermediate concepts. Building on powerplay.
- DEATH OVERS (Overs 16–20): 2–4 advanced concepts. High-impact and challenging.

Rules:
1. Each node must have a unique id like "node-1", "node-2", etc.
2. Nodes within the same phase connect sequentially (node-1 → node-2 → node-3).
3. The last node of one phase connects to the first node of the next phase.
4. Only node-1 is unlocked at the start.
5. Each short_analogy must reference IPL, cricket, or a specific IPL player/team.
6. Output STRICT JSON matching the schema below — no extra fields.

Output JSON schema:
{
  "topic": "string",
  "nodes": [
    {
      "id": "string",
      "label": "string",
      "phase": "powerplay" | "middle_overs" | "death_overs",
      "phase_label": "string",
      "short_analogy": "string",
      "unlocked": boolean,
      "completed": false,
      "is_net_practice": false
    }
  ],
  "edges": [
    { "id": "string", "source": "string", "target": "string" }
  ]
}
"""

PHASE_LABELS = {
    "powerplay": "Powerplay (Overs 1–6)",
    "middle_overs": "Middle Overs (Overs 7–15)",
    "death_overs": "Death Overs (Overs 16–20)",
}


def generate_concept_map(topic: str, user_level: str) -> ConceptMapResponse:
    user_prompt = (
        f"Create a learning path for the topic: '{topic}'\n"
        f"Student level: {user_level}\n\n"
        f"Generate 8 to 12 nodes total, distributed across the three phases. "
        f"Make sure the analogies are vivid and reference real IPL teams (CSK, MI, RCB, KKR, etc.) "
        f"or players (Rohit Sharma, Virat Kohli, MS Dhoni, Jasprit Bumrah, etc.)."
    )

    data = call_gemini_json(SYSTEM_PROMPT, user_prompt)

    nodes = [ConceptNode(**n) for n in data["nodes"]]
    edges = [ConceptEdge(**e) for e in data["edges"]]
    return ConceptMapResponse(topic=data["topic"], nodes=nodes, edges=edges)
