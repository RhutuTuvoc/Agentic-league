from pydantic import BaseModel, Field
from typing import Literal, Optional


# ── Shared ──────────────────────────────────────────────────────────────────

UserLevel = Literal["beginner", "intermediate", "advanced"]
Phase = Literal["powerplay", "middle_overs", "death_overs", "net_practice"]


# ── ConceptMap ───────────────────────────────────────────────────────────────

class ConceptMapRequest(BaseModel):
    topic: str = Field(..., min_length=2, max_length=120)
    user_level: UserLevel = "beginner"


class ConceptNode(BaseModel):
    id: str
    label: str
    phase: Phase
    phase_label: str
    short_analogy: str
    unlocked: bool = False
    completed: bool = False
    is_net_practice: bool = False


class ConceptEdge(BaseModel):
    id: str
    source: str
    target: str


class ConceptMapResponse(BaseModel):
    topic: str
    nodes: list[ConceptNode]
    edges: list[ConceptEdge]


# ── Lesson ───────────────────────────────────────────────────────────────────

class LessonRequest(BaseModel):
    node_id: str
    concept: str
    topic: str
    phase: Phase
    user_level: UserLevel = "beginner"


class LessonResponse(BaseModel):
    node_id: str
    concept: str
    content: str
    ipl_analogy: str
    key_points: list[str]
    player_example: str
    phase: Phase


# ── Quiz ─────────────────────────────────────────────────────────────────────

class QuizRequest(BaseModel):
    node_id: str
    concept: str
    lesson_content: str


class QuizResponse(BaseModel):
    node_id: str
    question: str
    options: list[str] = Field(..., min_length=4, max_length=4)
    correct_index: int = Field(..., ge=0, le=3)
    explanation: str
    difficulty: Phase


# ── Adaptation ───────────────────────────────────────────────────────────────

class AnswerEvalRequest(BaseModel):
    node_id: str
    concept: str
    topic: str
    is_correct: bool
    attempts: int = Field(..., ge=1)
    user_answer: str


class NetPracticeNode(BaseModel):
    id: str
    label: str
    content: str
    simpler_analogy: str


class AnswerEvalResponse(BaseModel):
    result: Literal["advance", "net_practice"]
    message: str
    net_practice_node: Optional[NetPracticeNode] = None
