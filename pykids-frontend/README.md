# PyKids — React + TypeScript Frontend

A rewritten version of the PyKids site as a real React + TypeScript app
(Vite), wired up to the FastAPI backend, with a brighter "Playground Sky"
color theme and playful animations built for kids ages 7–12.

## What's new vs. the original static site

- **Framework:** plain HTML/CSS/JS → React 18 + TypeScript (Vite)
- **Real backend integration:** every `// TODO: Backend Integration` from the
  original frontend is now a real `fetch` call — signup/login (JWT stored in
  `localStorage`), lessons + progress, profile (XP/level/badges/weekly XP),
  the code playground (`POST /api/run`), and the contact form.
- **New "Playground Sky" theme:** a bright sky-blue background with grape,
  coral, sunshine-yellow, and mint accents, thick sticker-style borders, and
  a chunky rounded display font (Baloo 2) — designed to feel like a
  playground, not a spreadsheet.
- **Animations:** a floating/bouncing mascot, a speech bubble that "pops" on
  every new line, shimmering XP progress bars, bouncing badge unlocks, a
  confetti burst when a lesson is completed, drifting background blobs, and
  jelly-press buttons.

## Getting started

```bash
npm install
cp .env.example .env   # point VITE_API_URL at your backend if it's not on 127.0.0.1:8000
npm run dev
```

The app runs at **http://localhost:5173**. Start the PyKids FastAPI backend
separately (see its own README — `uvicorn app.main:app --reload`); CORS is
already open on the backend, so no extra config is needed there.

## Project structure

```
src/
├── api/client.ts         Typed fetch wrapper (auth header, error handling)
├── context/AuthContext.tsx   Signup/login/logout + current user, JWT in localStorage
├── types.ts                Types mirroring the backend's Pydantic schemas
├── components/
│   ├── Layout.tsx, Navbar.tsx, Footer.tsx, BlobBackground.tsx
│   ├── Mascot.tsx           Pixel the fox + animated speech bubble
│   ├── CodeEditor.tsx       Line numbers, run/clear/reset, console, snippets
│   ├── Confetti.tsx         Celebration burst on lesson completion
│   ├── BadgeTile.tsx, ProtectedRoute.tsx
├── pages/
│   ├── Home.tsx, About.tsx, Lessons.tsx, Playground.tsx, Profile.tsx
│   ├── Login.tsx, Signup.tsx, Contact.tsx, Faq.tsx, NotFound.tsx
└── styles/
    ├── theme.css        Design tokens (colors, type, shadows) + keyframes
    ├── layout.css       Header/nav/footer + background blobs
    ├── components.css   Buttons, cards, forms, editor, badges, mascot
    └── pages.css        Per-page layout grids
```

## How each backend endpoint is used

| Endpoint                          | Used in                          |
| ---------------------------------- | --------------------------------- |
| `POST /api/auth/signup`            | `pages/Signup.tsx`                |
| `POST /api/auth/login`             | `pages/Login.tsx`                 |
| `GET /api/auth/me`                 | `context/AuthContext.tsx` (on load, to restore a session from the saved token) |
| `GET /api/lessons`                 | `pages/Lessons.tsx`               |
| `POST /api/lessons/{id}/progress`  | `pages/Lessons.tsx` ("Start lesson" / "Continue" buttons) |
| `GET /api/profile`                 | `pages/Profile.tsx`               |
| `POST /api/contact`                | `pages/Contact.tsx`               |
| `POST /api/run`                    | `components/CodeEditor.tsx` (used on Home and Playground) |

`/profile` is behind `ProtectedRoute` and redirects to `/login` if there's no
signed-in user; every other page works whether or not you're logged in
(lessons just won't save progress until you sign in).

## Notes

- No CSS framework — hand-written CSS custom properties, so the whole theme
  can be re-colored from the token list at the top of `src/styles/theme.css`.
- Respects `prefers-reduced-motion` (all animations are disabled for users
  who've asked for that).
- To build for production: `npm run build` (outputs to `dist/`), then
  `npm run preview` to check it locally.
