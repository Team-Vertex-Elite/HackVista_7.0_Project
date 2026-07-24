from datetime import date, timedelta
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas, auth
router = APIRouter(prefix="/api/profile", tags=["Profile"])


@router.get("", response_model=schemas.ProfileOut)
def get_profile(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    unlocked_badge_ids = {
        row.badge_id
        for row in db.query(models.UserBadge).filter(
            models.UserBadge.user_id == current_user.id
        )
    }
    all_badges = db.query(models.Badge).order_by(models.Badge.order).all()
    badges = [
        schemas.BadgeOut(
            emoji=b.emoji, label=b.label, locked=b.id not in unlocked_badge_ids
        )
        for b in all_badges
    ]

    completed_lessons = [
        row.title
        for row in (
            db.query(models.Lesson.title)
            .join(models.LessonProgress, models.LessonProgress.lesson_id == models.Lesson.id)
            .filter(
                models.LessonProgress.user_id == current_user.id,
                models.LessonProgress.completed.is_(True),
            )
            .order_by(models.Lesson.order)
        )
    ]

    today = date.today()
    weekly_xp = []
    for days_ago in range(6, -1, -1):
        day = today - timedelta(days=days_ago)
        log = (
            db.query(models.XpLog)
            .filter(models.XpLog.user_id == current_user.id, models.XpLog.day == day)
            .first()
        )
        weekly_xp.append(log.amount if log else 0)

    return schemas.ProfileOut(
        name=current_user.name,
        avatar_emoji=current_user.avatar_emoji,
        xp=current_user.xp,
        level=current_user.level,
        xp_to_next=current_user.xp_to_next,
        badges=badges,
        completed_lessons=completed_lessons,
        weekly_xp=weekly_xp,
    )
