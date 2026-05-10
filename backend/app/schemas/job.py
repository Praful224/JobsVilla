from datetime import datetime

from pydantic import BaseModel, HttpUrl


class JobBase(BaseModel):
    company: str
    role: str
    description: str
    skills: list[str]
    location: str
    experience: str
    salary: str
    apply_link: HttpUrl
    work_mode: str = "Remote"


class JobCreate(JobBase):
    pass


class JobUpdate(BaseModel):
    company: str | None = None
    role: str | None = None
    description: str | None = None
    skills: list[str] | None = None
    location: str | None = None
    experience: str | None = None
    salary: str | None = None
    apply_link: HttpUrl | None = None
    work_mode: str | None = None


class JobRead(JobBase):
    id: int
    created_at: datetime

    model_config = {"from_attributes": True}
