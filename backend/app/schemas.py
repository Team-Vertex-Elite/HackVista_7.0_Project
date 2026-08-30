from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, EmailStr, ConfigDict, Field

class SignupRequest(BaseModel):
    username: str = Field(min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(min_length=4, max_length=100)
    confirm: str


class LoginRequest(BaseModel):
    username: str
    password: str


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    username: str
    email: EmailStr
    name: str
    avatar_emoji: str = Field(serialization_alias="avatarEmoji")


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut

class LessonOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    number: int
    title: str
    description: str
    difficulty: str
    percent: int = 0
    completed: bool = False


class LessonProgressUpdate(BaseModel):
    percent: int = Field(ge=0, le=100)


class BadgeOut(BaseModel):
    emoji: str
    label: str
    locked: bool


class ProfileOut(BaseModel):
    name: str
    avatar_emoji: str = Field(serialization_alias="avatarEmoji")
    xp: int
    level: int
    xp_to_next: int = Field(serialization_alias="xpToNext")
    badges: List[BadgeOut]
    completed_lessons: List[str] = Field(serialization_alias="completedLessons")
    weekly_xp: List[int] = Field(serialization_alias="weeklyXp")


class ContactRequest(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    email: EmailStr
    message: str = Field(min_length=1, max_length=2000)


class ContactOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    email: EmailStr
    message: str
    created_at: datetime

class RunCodeRequest(BaseModel):
    code: str = Field(max_length=5000)


class ConsoleLine(BaseModel):
    text: str
    type: str


class RunCodeResponse(BaseModel):
    output: List[ConsoleLine]
    mascot_line: str = Field(serialization_alias="mascotLine")


class HintRequest(BaseModel):
    code: str = Field(max_length=5000)
    output: List[str] = Field(default_factory=list)
    error: Optional[str] = None


class HintResponse(BaseModel):
    hint: str
    source: str
