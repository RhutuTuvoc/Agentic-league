from fastapi import APIRouter, HTTPException
from models.schemas import QuizRequest, QuizResponse, AnswerEvalRequest, AnswerEvalResponse
from agents.quiz_agent import generate_quiz
from agents.adaptation_agent import evaluate_answer

router = APIRouter(prefix="/api", tags=["quiz"])


@router.post("/generate-quiz", response_model=QuizResponse)
async def create_quiz(req: QuizRequest):
    try:
        return generate_quiz(
            node_id=req.node_id,
            concept=req.concept,
            lesson_content=req.lesson_content,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/evaluate-answer", response_model=AnswerEvalResponse)
async def eval_answer(req: AnswerEvalRequest):
    try:
        return evaluate_answer(
            node_id=req.node_id,
            concept=req.concept,
            topic=req.topic,
            is_correct=req.is_correct,
            attempts=req.attempts,
            user_answer=req.user_answer,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
