# PyKids Backend Blueprint

A kid-friendly Python-learning platform backend contract.

This repository defines the API routes, data models, and content structures for a learning app that teaches kids Python through courses, lessons, code exercises, and progress tracking.

## 🚀 Project Overview

PyKids is a playful learning platform for children that combines:
- Authenticated kid accounts with parental email support
- Structured curriculum content: courses, modules, lessons, challenges
- Sandbox code execution for interactive Python practice
- Progress & gamification with XP, badges, streaks, and a leaderboard

## 🧱 High-Level Architecture

The backend is organized into four main domains, each suitable for its own router/module:

1. **Auth**
   - Sign up, login, logout, refresh token, and current user profile
2. **Content**
   - Courses → Modules → Lessons → Challenge content
3. **Code Runner**
   - Execute code from the practice editor and submit challenge attempts
4. **Progress**
   - Track XP, level, streaks, completed lessons, badges, and leaderboard

### Suggested stack

- Python backend: `FastAPI` or `Flask`
- Database: `PostgreSQL` or `SQLite`
- Code sandbox: `Judge0`, `Piston`, or a restricted subprocess runner

## 📦 Core Data Models

These entities represent the backend data contract and JSON shapes used by the frontend.

### User

- `id`: integer / uuid
- `username`: string
- `age_group`: enum `"7-9" | "10-12" | "13-15"`
- `parent_email`: string
- `avatar_id`: integer
- `xp_total`: integer
- `level`: integer (derived from `xp_total`)
- `streak_days`: integer
- `created_at`: datetime

### Course → Module → Lesson

A curriculum tree with three nested levels.

**Course**
- `id`: integer
- `title`: string
- `icon`: string (URL)

**Module**
- `id`: integer
- `title`: string
- `order`: integer

**Lesson**
- `id`: integer
- `title`: string
- `content_blocks`: array
- `xp_reward`: integer
- `difficulty`: enum `"easy" | "medium" | "hard"`

### Content Block

A lesson is made of ordered content blocks.

- `type`: enum `"text" | "video" | "image" | "code_demo" | "quiz" | "challenge"`
- `body`: string or object
- `order`: integer

Example content block:

```json
{
  "type": "code_demo",
  "body": {
    "starter_code": "name = \"Ava\"\nprint(name)",
    "explanation": "A variable is a labeled box that stores a value."
  },
  "order": 2
}
```

### Challenge

- `id`: integer
- `prompt`: string
- `starter_code`: string
- `test_cases`: array
- `hint`: string
- `xp_reward`: integer

### Submission

- `user_id`: integer
- `challenge_id`: integer
- `code`: string
- `status`: enum `"passed" | "failed" | "error"`
- `output`: string
- `error_message`: string
- `submitted_at`: datetime

### Badge / Achievement

- `id`: integer
- `name`: string
- `icon`: string (URL)
- `criteria`: string
- `earned_at`: datetime or `null`

## 🌐 API Routes

All authenticated routes should expect a `Bearer` token.

### Auth

- `POST /api/auth/signup`
  - Create a new kid account with parent email
- `POST /api/auth/login`
  - Log in and return access token + user profile
- `POST /api/auth/logout`
  - Invalidate the current session
- `POST /api/auth/refresh`
  - Refresh an expiring access token
- `GET /api/auth/me`
  - Get the logged-in user's profile

### Content

- `GET /api/courses`
  - List all courses with title, icon, and progress percentage
- `GET /api/courses/{course_id}`
  - Get a course with its modules
- `GET /api/modules/{module_id}/lessons`
  - List lessons in a module
- `GET /api/lessons/{lesson_id}`
  - Get a lesson's full content blocks
- `GET /api/lessons/{lesson_id}/challenge`
  - Get the coding challenge tied to a lesson

### Code Runner

- `POST /api/run`
  - Execute arbitrary code from the practice editor and return stdout/stderr
- `POST /api/challenges/{challenge_id}/submit`
  - Submit code for a challenge and auto-grade against `test_cases`
- `GET /api/challenges/{challenge_id}/submissions`
  - Get a user's past attempts for a challenge

### Progress & Gamification

- `GET /api/users/{user_id}/progress`
  - Overall progress data: XP, level, streak, completed lessons
- `POST /api/lessons/{lesson_id}/complete`
  - Mark a lesson completed and award XP
- `GET /api/users/{user_id}/badges`
  - List earned and locked badges
- `GET /api/leaderboard`
  - Optional leaderboard sorted by XP

> Keep write routes idempotent-friendly so repeated button taps do not double-award XP.

## 🧪 Example Request / Response

**Request**

`POST /api/challenges/12/submit`

```json
{
  "code": "for i in range(5):\n    print(i)"
}
```

**Response**

```json
{
  "status": "passed",
  "output": "0\n1\n2\n3\n4",
  "xp_awarded": 20,
  "badge_unlocked": null
}
```

## 📚 Python Curriculum Content Reference

Use these types to shape the beginner curriculum for the platform.

- `int`: whole numbers — `age = 10`
- `float`: decimal numbers — `height = 4.5`
- `str`: text — `name = "Ava"`
- `bool`: true/false — `is_fun = True`
- `list`: ordered changeable collection — `pets = ["cat", "dog"]`
- `tuple`: ordered immutable collection — `point = (2, 3)`
- `dict`: key/value pairs — `player = {"name": "Ava", "score": 10}`
- `set`: unordered unique values — `colors = {"red", "blue"}`
- `NoneType`: nothing — `score = None`

## 🎨 Suggested Visual Treatment

- Show each variable as a labeled box representing the data it holds
- Use color coding for types consistently across the app
- Animate `list` and `dict` as spatial boxes so indexing and keys feel tangible
- Pair new types with runnable demo blocks using `/api/run`

## 🛠 Suggested Build Order

1. Auth
2. Content (read-only curriculum tree)
3. Static lesson rendering on frontend
4. Code Runner
5. Progress tracking and badges

## 📄 Notes

This blueprint is intended as the backend contract for a frontend teammate to build against. Mock the JSON shapes above and swap in real API calls once the backend is live.

---

### Repository contents

- `pykids_backend_blueprint.pdf` — full backend contract and API specification
- `README.md` — project overview, API routes, data models, and implementation guidance
