# PyKids — Backend

This is the FastAPI backend for the PyKids frontend. It's written in
plain, beginner-friendly Python — every file has comments explaining
*why*, not just *what*.

It fills in every `// TODO: Backend Integration` spot from the
frontend's README:

| Frontend TODO                  | File               | Backend endpoint                     |
|---------------------------------|--------------------|---------------------------------------|
| `// TODO: Login API`            | `js/login.js`      | `POST /api/auth/login`                |
| `// TODO: Backend Integration`  | `js/login.js`      | `POST /api/auth/signup`               |
| `// TODO: Load Lessons`         | `lessons.html`     | `GET /api/lessons`                    |
| `// TODO: Load User Profile`    | `js/profile.js`    | `GET /api/profile`                    |
| `// TODO: Execute Python Code`  | `js/editor.js`, `js/home.js`, `js/playground.js` | `POST /api/run` |
| `// TODO: Backend Integration`  | `js/contact.js`    | `POST /api/contact`                   |

## 1. Install & run

```bash
cd pykids_backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API is now running at **http://127.0.0.1:8000**.
Open **http://127.0.0.1:8000/docs** to see and try every endpoint in
your browser (FastAPI builds this page for you automatically).

A file called `pykids.db` will appear next to `app/` — that's your
whole database, a single SQLite file. Delete it any time to start
fresh (it gets re-seeded with the 6 lessons and 8 badges automatically).

## 2. Project structure

```
pykids_backend/
├── app/
│   ├── main.py           <- starts the app, plugs in every router
│   ├── database.py       <- connects to the SQLite database
│   ├── models.py          <- database tables (User, Lesson, Badge, ...)
│   ├── schemas.py         <- shapes of JSON going in/out of the API
│   ├── auth.py             <- password hashing + login tokens (JWT)
│   ├── game_logic.py       <- XP, leveling, badge-unlock rules
│   ├── code_runner.py      <- safely runs a child's Python code
│   ├── seed_data.py        <- fills in the 6 lessons + 8 badges
│   └── routers/
│       ├── auth_routes.py   <- /api/auth/signup, /api/auth/login, /api/auth/me
│       ├── lessons.py        <- /api/lessons
│       ├── profile.py        <- /api/profile
│       ├── contact.py        <- /api/contact
│       └── playground.py     <- /api/run
├── requirements.txt
└── README.md               <- you are here
```

## 3. How login works (in plain English)

1. `POST /api/auth/signup` with a username, email, and password creates
   an account. The password is scrambled with `bcrypt` before it's
   saved — the real password is never stored anywhere.
2. `POST /api/auth/login` checks the username/password and, if
   correct, returns an `access_token` (a JWT).
3. The frontend should save that token (e.g. in `localStorage`) and
   send it back on every request that needs to know *who's asking*,
   as a header:
   ```
   Authorization: Bearer <the token>
   ```
4. Endpoints like `/api/profile` use `Depends(auth.get_current_user)`
   to read that header and figure out which user is logged in.

## 4. How the "Run" button works now

The original `fakeRunPython()` in `js/editor.js` only used a regex to
*pretend* to run Python. `POST /api/run` actually runs the code, but
safely for a kids' platform:

- Only a small, safe list of functions is available (`print`, `range`,
  `len`, `str`, `int`, loops, `if`/`else`, simple math, etc). Things
  like `open()`, `import`, `eval()`, and `exec()` are not available at
  all, so code can't touch files, the network, or the rest of the
  computer.
- Code runs in its own short-lived process with a 3-second time limit,
  so something like `while True: pass` gets stopped instead of
  freezing the server.

Request/response shape (matches what `editor.js` already expects):

```jsonc
// POST /api/run
{ "code": "print(\"Hello World\")" }

// 200 OK
{
  "output": [{ "text": "Hello World", "type": "ok" }],
  "mascotLine": "Hello World"
}
```

## 5. Example: wiring up `js/login.js`

Where the frontend currently has:

```js
// TODO: Login API — POST credentials to backend auth endpoint
```

you'd replace the `setTimeout` demo with something like:

```js
const response = await fetch("http://127.0.0.1:8000/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    username: username.value.trim(),
    password: password.value.trim(),
  }),
});

if (!response.ok) {
  error.textContent = "Incorrect username or password.";
  error.classList.add("show");
  return;
}

const data = await response.json();
localStorage.setItem("pykids_token", data.access_token);
window.location.href = "profile.html";
```

Every other TODO in the frontend follows the same pattern: `fetch()`
the matching endpoint from the table above, using
`Authorization: Bearer <token>` on any endpoint that needs to know who
you are (`/api/profile`, `/api/lessons/{id}/progress`).

## 6. A note on the database

This uses SQLite on purpose — it's a single file, needs no server or
setup, and is perfect for learning and small projects. If PyKids ever
needs to handle lots of real traffic, only `app/database.py` would
need to change (swap the `DATABASE_URL` for a Postgres/MySQL one) —
none of the models, schemas, or routes would need to change at all.
