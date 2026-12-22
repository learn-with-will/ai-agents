# cafe/explain_error.py
ADVICE = {
    400: "the request isn't accepted: read the message, it usually names the field",
    401: "no valid key: check the environment variable in this terminal",
    403: "the key isn't allowed to do this",
    404: "not found: compare the model name with the provider's list",
    429: "a limit was reached: slow down, or check your quota and spend limit",
}


def explain(error: Exception) -> str:
    """One line for the café's log, for errors from any of the three SDKs."""
    status = getattr(error, "status_code", None)
    if status is None:
        return f"no reply at all ({type(error).__name__}): check the connection or the server"
    if status >= 500:
        return f"{status}: the provider's side; the SDK already retried"
    return f"{status}: {ADVICE.get(status, 'read the message')}"
