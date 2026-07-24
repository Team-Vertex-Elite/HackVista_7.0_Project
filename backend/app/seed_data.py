from sqlalchemy.orm import Session

from app import models

LESSONS = [
    {
        "number": 1,
        "title": "Hello World",
        "description": "Print your very first message and meet Pixel's reactions.",
        "difficulty": "Easy",
        "order": 1,
    },
    {
        "number": 2,
        "title": "Variables",
        "description": "Store names, numbers, and words inside little labeled boxes.",
        "difficulty": "Easy",
        "order": 2,
    },
    {
        "number": 3,
        "title": "Numbers",
        "description": "Add, subtract, and play with math the Python way.",
        "difficulty": "Easy",
        "order": 3,
    },
    {
        "number": 4,
        "title": "Conditions",
        "description": "Teach Pixel to make decisions with if and else.",
        "difficulty": "Medium",
        "order": 4,
    },
    {
        "number": 5,
        "title": "Loops",
        "description": "Repeat actions without repeating yourself - for and while.",
        "difficulty": "Medium",
        "order": 5,
    },
    {
        "number": 6,
        "title": "Functions",
        "description": "Package up code into reusable, nameable little machines.",
        "difficulty": "Hard",
        "order": 6,
    },
]

BADGES = [
    {"emoji": "🌟", "label": "First Steps", "order": 1},
    {"emoji": "🐍", "label": "Snake Charmer", "order": 2},
    {"emoji": "🔁", "label": "Loop Master", "order": 3},
    {"emoji": "🧩", "label": "Function Fan", "order": 4},
    {"emoji": "🏆", "label": "Champion", "order": 5},
    {"emoji": "🚀", "label": "Rocket Coder", "order": 6},
    {"emoji": "🎯", "label": "Sharp Shooter", "order": 7},
    {"emoji": "🌈", "label": "All Star", "order": 8},
]


def seed_if_empty(db: Session) -> None:
    if db.query(models.Lesson).count() == 0:
        for lesson_data in LESSONS:
            db.add(models.Lesson(**lesson_data))

    if db.query(models.Badge).count() == 0:
        for badge_data in BADGES:
            db.add(models.Badge(**badge_data))

    db.commit()
