from datetime import datetime

from sqlalchemy import DateTime, JSON, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from app.config.database import Base


class Job(Base):
    __tablename__ = "jobs"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    company: Mapped[str] = mapped_column(String(160), index=True)
    role: Mapped[str] = mapped_column(String(180), index=True)
    description: Mapped[str] = mapped_column(Text)
    skills: Mapped[list[str]] = mapped_column(JSON, default=list)
    location: Mapped[str] = mapped_column(String(160), index=True)
    experience: Mapped[str] = mapped_column(String(80), index=True)
    salary: Mapped[str] = mapped_column(String(80))
    apply_link: Mapped[str] = mapped_column(String(600))
    work_mode: Mapped[str] = mapped_column(String(40), default="Remote")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
