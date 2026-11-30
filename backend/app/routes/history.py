import json
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.database import get_db
from app.db_models import PredictionLog
from app.schemas import HistoryResponse, HistoryItem

router = APIRouter(prefix="/api", tags=["History"])


@router.get("/history", response_model=HistoryResponse)
def get_history(
    limit: int = Query(50, ge=1, le=500),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(PredictionLog)
        .order_by(desc(PredictionLog.created_at))
        .limit(limit)
        .all()
    )

    items = []
    for r in rows:
        try:
            inp = json.loads(r.input_json)
            summary = (
                f"pic={inp.get('profile_pic')}, "
                f"posts={inp.get('num_posts')}, "
                f"followers={inp.get('num_followers')}, "
                f"following={inp.get('num_follows')}"
            )
        except Exception:
            summary = "—"

        items.append(HistoryItem(
            id=r.id,
            created_at=r.created_at.isoformat(),
            prediction=r.prediction,
            label=r.label,
            confidence=r.confidence,
            fake_probability=r.fake_probability,
            input_summary=summary,
        ))

    return HistoryResponse(total=len(items), items=items)


@router.delete("/history")
def clear_history(db: Session = Depends(get_db)):
    deleted = db.query(PredictionLog).delete()
    db.commit()
    return {"deleted": deleted}