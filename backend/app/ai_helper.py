"""
Pixel's AI brain 🦊✨

Wraps Google's Gemini API to turn a kid's code + console output + error
into a short, encouraging, kid-friendly hint — never the full fixed code,
just a nudge in the right direction.

If GEMINI_API_KEY isn't set (or the API call fails for any reason - bad
key, network hiccup, rate limit), we fall back to a small set of
hand-written, rule-based hints keyed off the error type. This means the
Playground's "Ask Pixel AI" button always returns *something* useful,
even with zero setup - handy for a hackathon demo.
"""

import os
from typing import List, Optional

from google import genai
from google.genai import types

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
# "gemini-flash-latest" is Google's floating alias for their newest Flash
# model, so this stays correct without needing manual bumps as models
# come and go. Override with GEMINI_MODEL if you want to pin a version.
MODEL_NAME = os.environ.get("GEMINI_MODEL", "gemini-flash-latest")

SYSTEM_INSTRUCTION = (
    "You are Pixel, a cheerful fox mascot who helps children aged 7-12 learn Python "
    "inside a coding playground called PyKids. A kid just pressed 'Run' on some code. "
    "Respond in 2-3 short, simple sentences, written directly to the kid. "
    "If there was an error, gently explain what the error means in plain, non-scary "
    "language, and give exactly ONE small hint toward fixing it yourself — "
    "never write out the corrected code for them. "
    "If there was no error, give an encouraging observation about their code or a tiny "
    "idea to try next. "
    "Keep it warm and positive. Use at most one emoji. Never mention that you are an AI "
    "or a language model — you are just Pixel."
)

_client: Optional["genai.Client"] = None
_client_init_attempted = False


def _get_client():
    """Create the Gemini client once and reuse it. Returns None if no API key is configured."""
    global _client, _client_init_attempted
    if not _client_init_attempted:
        _client_init_attempted = True
        if GEMINI_API_KEY:
            _client = genai.Client(api_key=GEMINI_API_KEY)
    return _client


def get_code_hint(
    code: str,
    output_lines: List[str],
    error_message: Optional[str],
) -> dict:
    """Returns {"hint": str, "source": "ai" | "fallback"}."""

    fallback_hint = _fallback_hint(error_message)

    client = _get_client()
    if client is None:
        return {"hint": fallback_hint, "source": "fallback"}

    output_text = "\n".join(output_lines) if output_lines else "(no output)"
    error_text = error_message or "(no error — the code ran successfully)"

    prompt = (
        f"Kid's code:\n```python\n{code}\n```\n\n"
        f"Console output:\n{output_text}\n\n"
        f"Error (if any):\n{error_text}\n\n"
        "Write Pixel's response now."
    )

    try:
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_INSTRUCTION,
                max_output_tokens=200,
            ),
        )
        text = (getattr(response, "text", None) or "").strip()
        if not text:
            return {"hint": fallback_hint, "source": "fallback"}
        return {"hint": text, "source": "ai"}
    except Exception:
        # Any failure (bad key, quota, network) — fall back quietly rather
        # than breaking the Playground experience for a kid.
        return {"hint": fallback_hint, "source": "fallback"}


def _fallback_hint(error_message: Optional[str]) -> str:
    if not error_message:
        return (
            "Nice work, your code ran! 🎉 Try changing one of the values and "
            "running it again to see what happens."
        )

    lowered = error_message.lower()

    if "nameerror" in lowered:
        return (
            "Pixel spotted a NameError — that usually means you used a word "
            "Python hasn't seen yet. Check that every variable name is spelled "
            "exactly the same everywhere you use it!"
        )
    if "syntaxerror" in lowered:
        return (
            "That's a SyntaxError — Python's grammar checker caught something. "
            "Look nearby for a missing colon ':', quote mark, or bracket."
        )
    if "indentationerror" in lowered:
        return (
            "Python cares a lot about spacing! This looks like an "
            "IndentationError — make sure the lines inside a block (after "
            "`if`, `for`, or `while`) are indented by the same amount."
        )
    if "typeerror" in lowered:
        return (
            "A TypeError means two things you tried to combine don't match — "
            "like adding text and a number together. Try wrapping a number "
            "with str() if you're joining it with text."
        )
    if "zerodivisionerror" in lowered:
        return "Whoops — dividing by zero isn't allowed! Check what's on the bottom of that division."
    if "indexerror" in lowered:
        return (
            "An IndexError means you asked for a spot in a list that doesn't "
            "exist. Remember, counting starts at 0, not 1!"
        )
    if "keyerror" in lowered:
        return "A KeyError means that key isn't in your dictionary yet. Double-check the spelling!"

    return (
        "Pixel spotted an error in there — read the message closely, it "
        "usually points right at the line to check. You've got this! 💪"
    )
