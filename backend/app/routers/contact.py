from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas

router = APIRouter(prefix="/api/contact", tags=["Contact"])


@router.post("", response_model=schemas.ContactOut, status_code=201)
def submit_contact_form(payload: schemas.ContactRequest, db: Session = Depends(get_db)):
    message = models.ContactMessage(
        name=payload.name, email=payload.email, message=payload.message
    )
    db.add(message)
    db.commit()
    db.refresh(message)
    return message
