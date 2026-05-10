from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.dependencies.auth import require_admin
from app.models.job import Job
from app.models.user import User
from app.schemas.job import JobCreate, JobRead, JobUpdate
from app.services.telegram_service import post_job_to_telegram

router = APIRouter(prefix="/jobs", tags=["jobs"])


@router.get("", response_model=list[JobRead])
def list_jobs(
    skill: str | None = Query(default=None),
    location: str | None = Query(default=None),
    experience: str | None = Query(default=None),
    company: str | None = Query(default=None),
    db: Session = Depends(get_db),
) -> list[Job]:
    statement = select(Job).order_by(Job.created_at.desc())

    if location:
        statement = statement.where(Job.location.ilike(f"%{location}%"))
    if experience:
        statement = statement.where(Job.experience == experience)
    if company:
        statement = statement.where(Job.company.ilike(f"%{company}%"))

    jobs = list(db.scalars(statement).all())
    if skill:
        skill_lower = skill.lower()
        jobs = [job for job in jobs if any(item.lower() == skill_lower for item in job.skills)]

    return jobs


@router.get("/{job_id}", response_model=JobRead)
def get_job(job_id: int, db: Session = Depends(get_db)) -> Job:
    job = db.get(Job, job_id)
    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found.")
    return job


@router.post("", response_model=JobRead, status_code=201)
async def create_job(
    payload: JobCreate,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
) -> Job:
    job = Job(**payload.model_dump(mode="json"))
    db.add(job)
    db.commit()
    db.refresh(job)
    await post_job_to_telegram(job)
    return job


@router.put("/{job_id}", response_model=JobRead)
def update_job(
    job_id: int,
    payload: JobUpdate,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
) -> Job:
    job = db.get(Job, job_id)
    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found.")

    for key, value in payload.model_dump(exclude_unset=True, mode="json").items():
        setattr(job, key, value)

    db.add(job)
    db.commit()
    db.refresh(job)
    return job


@router.delete("/{job_id}", status_code=204)
def delete_job(
    job_id: int,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
) -> None:
    job = db.get(Job, job_id)
    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found.")
    db.delete(job)
    db.commit()
