import io
import contextlib
import multiprocessing

SAFE_BUILTINS = {
    "print": print,
    "range": range,
    "len": len,
    "str": str,
    "int": int,
    "float": float,
    "bool": bool,
    "list": list,
    "dict": dict,
    "tuple": tuple,
    "set": set,
    "abs": abs,
    "min": min,
    "max": max,
    "sum": sum,
    "sorted": sorted,
    "enumerate": enumerate,
    "True": True,
    "False": False,
    "None": None,
}

MAX_RUN_SECONDS = 3


def _run_in_subprocess(code: str, result_queue: multiprocessing.Queue) -> None:
    output_buffer = io.StringIO()
    safe_globals = {"__builtins__": SAFE_BUILTINS}

    try:
        with contextlib.redirect_stdout(output_buffer):
            exec(code, safe_globals)
        result_queue.put({"ok": True, "text": output_buffer.getvalue()})
    except Exception as error:
        result_queue.put(
            {
                "ok": False,
                "text": output_buffer.getvalue(),
                "error": f"{type(error).__name__}: {error}",
            }
        )


def run_python_code(code: str) -> dict:
    code = code or ""

    if not code.strip():
        return {
            "output": [{"text": "// Write some code and press Run!", "type": "err"}],
            "mascot_line": "I'm waiting for some code! ✨",
        }

    result_queue: multiprocessing.Queue = multiprocessing.Queue()
    process = multiprocessing.Process(
        target=_run_in_subprocess, args=(code, result_queue)
    )
    process.start()
    process.join(timeout=MAX_RUN_SECONDS)

    if process.is_alive():
        
        process.terminate()
        process.join()
        return {
            "output": [
                {
                    "text": "Your code took too long to run (maybe an endless loop?). Try again!",
                    "type": "err",
                }
            ],
            "mascot_line": "Whoa, that took forever! Let's try something shorter. ⏳",
        }

    if result_queue.empty():
        return {
            "output": [{"text": "Something went wrong running your code.", "type": "err"}],
            "mascot_line": "Hmm, that didn't quite work. Let's try again!",
        }

    result = result_queue.get()
    printed_lines = [line for line in result["text"].split("\n") if line != ""]

    if result["ok"]:
        if not printed_lines:
            return {
                "output": [
                    {
                        "text": "Your code ran with no output. Try adding a print(\"...\")!",
                        "type": "err",
                    }
                ],
                "mascot_line": "That worked, but I didn't hear anything to say!",
            }
        output = [{"text": line, "type": "ok"} for line in printed_lines]
        return {"output": output, "mascot_line": " ".join(printed_lines)}

    output = [{"text": line, "type": "ok"} for line in printed_lines]
    output.append({"text": result["error"], "type": "err"})
    return {
        "output": output,
        "mascot_line": "Oops, my circuits caught an error in there. Let's fix it together!",
    }
