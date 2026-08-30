from dotenv import load_dotenv

# Load variables from a local .env file (if present) before any other app
# module reads os.environ — this is what makes PYKIDS_SECRET_KEY and
# GEMINI_API_KEY pick up automatically without exporting them by hand.
load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, Base, SessionLocal
from app import seed_data
from app.routers import auth_routes, lessons, profile, contact, playground

Base.metadata.create_all(bind=engine)

with SessionLocal() as db:
    seed_data.seed_if_empty(db)

app = FastAPI(
    title="PyKids API",
    description="Backend for the PyKids frontend - lets kids sign up, take lessons, "
                 "earn badges, and safely run real Python code.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    # NOTE: allow_credentials must stay False while allow_origins is "*" —
    # browsers reject that combination outright. The app authenticates with
    # a Bearer token (not cookies), so credentials aren't needed anyway.
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router)
app.include_router(lessons.router)
app.include_router(profile.router)
app.include_router(contact.router)
app.include_router(playground.router)


@app.get("/", tags=["Health"])
def read_root():
    """A simple endpoint to check the API is alive."""
    return {"message": "PyKids API is running! Visit /docs to explore it. 🐍"}
