const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

// Error carrying the HTTP status and per-field errors from the backend.
export class ApiError extends Error {
  constructor(message, status, fieldErrors = {}) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

const UNREACHABLE_MESSAGE = "We couldn't reach the server. Check your connection and try again.";
// Status codes a proxy (nginx in Docker) returns, as an HTML page, when the
// backend itself is down. The backend's own 5xx replies are JSON with a message.
const PROXY_DOWN_STATUSES = [502, 503, 504];
const isJson = (res) => res.headers.get("content-type")?.includes("application/json");
// Give up on a request that hangs, so loading states can't spin forever.
const REQUEST_TIMEOUT_MS = 15000;

// `body` can be a plain object (sent as JSON) or FormData (sent as-is, for file
// uploads; the browser sets the multipart Content-Type itself).
export async function request(path, { method = "GET", body, token, timeout = REQUEST_TIMEOUT_MS } = {}) {
  const isForm = body instanceof FormData;
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(body && !isForm && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: isForm ? body : body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(timeout),
    });
  } catch {
    throw new ApiError(UNREACHABLE_MESSAGE, 0);
  }

  if (PROXY_DOWN_STATUSES.includes(res.status) && !isJson(res)) {
    throw new ApiError(UNREACHABLE_MESSAGE, res.status);
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(data.message || "Something went wrong. Please try again.", res.status, data.errors);
  }
  return data.data;
}
