from datetime import datetime

from pydantic import BaseModel

from app.schemas.user import UserRead


class MentorBase(BaseModel):
    bio: str
    skills: list[str]
    pricing: int
    rating: float = 0


class MentorCreate(MentorBase):
    user_id: int


class MentorRead(MentorBase):
    id: int
    user_id: int
    created_at: datetime
    user: UserRead | None = None

    model_config = {"from_attributes": True}
