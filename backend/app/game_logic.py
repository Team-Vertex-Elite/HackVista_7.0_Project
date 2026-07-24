from datetime import date
from sqlalchemy.orm import Session
from app import models

XP_PER_LESSON_COMPLETED = 100


def award_xp(db: Session, user: models.User, amount: int) -> None:

    user.xp += amount

    while user.xp >= user.xp_to_next:
        user.level += 1
        user.xp_to_next += 500

    today_log = (
        db.query(models.XpLog)
        .filter(models.XpLog.user_id == user.id, models.XpLog.day == date.today())
        .first()
    )
    if today_log:
        today_log.amount += amount
    else:
        db.add(models.XpLog(user_id=user.id, day=date.today(), amount=amount))

    db.commit()


def _completed_titles(db: Session, user: models.User) -> set:
    rows = (
        db.query(models.Lesson.title)
        .join(models.LessonProgress, models.LessonProgress.lesson_id == models.Lesson.id)
        .filter(models.LessonProgress.user_id == user.id, models.LessonProgress.completed.is_(True))
        .all()
    )
    return {row[0] for row in rows}


def _unlock(db: Session, user: models.User, badge_label: str) -> None:
    badge = db.query(models.Badge).filter(models.Badge.label == badge_label).first()
    if badge is None:
        return
    already = (
        db.query(models.UserBadge)
        .filter(models.UserBadge.user_id == user.id, models.UserBadge.badge_id == badge.id)
        .first()
    )
    if already is None:
        db.add(models.UserBadge(user_id=user.id, badge_id=badge.id))


def recalculate_badges(db: Session, user: models.User) -> None:
    
    completed = _completed_titles(db, user)
    total_lessons = db.query(models.Lesson).count()

    if len(completed) >= 1:
        _unlock(db, user, "First Steps")
    if "Hello World" in completed:
        _unlock(db, user, "Snake Charmer")
    if "Loops" in completed:
        _unlock(db, user, "Loop Master")
    if "Functions" in completed:
        _unlock(db, user, "Function Fan")
    if {"Hello World", "Variables", "Numbers"} <= completed:
        _unlock(db, user, "Sharp Shooter")
    if user.level >= 5:
        _unlock(db, user, "Rocket Coder")
    if total_lessons and len(completed) >= total_lessons:
        _unlock(db, user, "Champion")

    db.commit()

    other_badges = db.query(models.Badge).filter(models.Badge.label != "All Star").count()
    unlocked_count = db.query(models.UserBadge).filter(models.UserBadge.user_id == user.id).count()
    if other_badges and unlocked_count >= other_badges:
        _unlock(db, user, "All Star")
        db.commit()
