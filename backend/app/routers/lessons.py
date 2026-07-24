from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas, auth, game_logic

router = APIRouter(prefix="/api/lessons", tags=["Lessons"])


@router.get("", response_model=List[schemas.LessonOut])
def list_lessons(
    db: Session = Depends(get_db),
    current_user: Optional[models.User] = Depends(auth.get_current_user_optional),
):
    lessons = db.query(models.Lesson).order_by(models.Lesson.order).all()

    progress_by_lesson = {}
    if current_user:
        rows = (
            db.query(models.LessonProgress)
            .filter(models.LessonProgress.user_id == current_user.id)
            .all()
        )
        progress_by_lesson = {row.lesson_id: row for row in rows}

    results = []
    for lesson in lessons:
        progress = progress_by_lesson.get(lesson.id)
        results.append(
            schemas.LessonOut(
                id=lesson.id,
                number=lesson.number,
                title=lesson.title,
                description=lesson.description,
                difficulty=lesson.difficulty,
                percent=progress.percent if progress else 0,
                completed=progress.completed if progress else False,
            )
        )
    return results


@router.post("/{lesson_id}/progress", response_model=schemas.LessonOut)
def update_lesson_progress(
    lesson_id: int,
    payload: schemas.LessonProgressUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):

    lesson = db.query(models.Lesson).filter(models.Lesson.id == lesson_id).first()
    if lesson is None:
        raise HTTPException(status_code=404, detail="Lesson not found.")

    progress = (
        db.query(models.LessonProgress)
        .filter(
            models.LessonProgress.user_id == current_user.id,
            models.LessonProgress.lesson_id == lesson_id,
        )
        .first()
    )

    was_already_completed = bool(progress and progress.completed)

    if progress is None:
        progress = models.LessonProgress(user_id=current_user.id, lesson_id=lesson_id)
        db.add(progress)

    progress.percent = payload.percent
    progress.completed = payload.percent >= 100
    db.commit()
    db.refresh(progress)

    if progress.completed and not was_already_completed:
        game_logic.award_xp(db, current_user, game_logic.XP_PER_LESSON_COMPLETED)
        game_logic.recalculate_badges(db, current_user)

    return schemas.LessonOut(
        id=lesson.id,
        number=lesson.number,
        title=lesson.title,
        description=lesson.description,
        difficulty=lesson.difficulty,
        percent=progress.percent,
        completed=progress.completed,
    )
