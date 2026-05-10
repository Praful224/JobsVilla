from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.config.database import get_db
from app.dependencies.auth import require_admin
from app.models.mentor import Mentor
from app.models.user import User
from app.schemas.mentor import MentorCreate, MentorRead

router = APIRouter(prefix="/mentors", tags=["mentors"])


@router.get("", response_model=list[MentorRead])
def list_mentors(db: Session = Depends(get_db)) -> list[Mentor]:
    statement = select(Mentor).options(selectinload(Mentor.user)).order_by(Mentor.rating.desc())
    return list(db.scalars(statement).all())


@router.get("/{mentor_id}", response_model=MentorRead)
def get_mentor(mentor_id: int, db: Session = Depends(get_db)) -> Mentor:
    statement = select(Mentor).options(selectinload(Mentor.user)).where(Mentor.id == mentor_id)
    mentor = db.scalar(statement)
    if not mentor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Mentor not found.")
    return mentor


@router.post("", response_model=MentorRead, status_code=201)
def create_mentor(
    payload: MentorCreate,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
) -> Mentor:
    mentor = Mentor(**payload.model_dump())
    db.add(mentor)
    db.commit()
    db.refresh(mentor)
    return mentor
