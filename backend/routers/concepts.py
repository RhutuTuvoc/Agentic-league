from fastapi import APIRouter, HTTPException
from models.schemas import ConceptMapRequest, ConceptMapResponse, LessonRequest, LessonResponse
from agents.concept_agent import generate_concept_map
from agents.lesson_agent import generate_lesson

router = APIRouter(prefix="/api", tags=["concepts"])


@router.post("/generate-map", response_model=ConceptMapResponse)
async def generate_map(req: ConceptMapRequest):
    try:
        return generate_concept_map(req.topic, req.user_level)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/get-lesson", response_model=LessonResponse)
async def get_lesson(req: LessonRequest):
    try:
        return generate_lesson(
            node_id=req.node_id,
            concept=req.concept,
            topic=req.topic,
            phase=req.phase,
            user_level=req.user_level,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
