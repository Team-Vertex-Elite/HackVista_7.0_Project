import type {
  ContactPayload,
  ContactResponse,
  HintResponse,
  Lesson,
  LoginPayload,
  Profile,
  RunResult,
  SignupPayload,
  TokenResponse,
  User,
} from "../types";

const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");
const TOKEN_KEY = "pykids_token";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null): void {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    throw new ApiError(
      "Pixel can't reach the PyKids server right now. Make sure the backend is running.",
      0
    );
  }

  if (!res.ok) {
    let detail = `Something went wrong (${res.status}).`;
    try {
      const body = await res.json();
      if (typeof body?.detail === "string") detail = body.detail;
    } catch {
      /* response wasn't JSON — keep the default message */
    }
    throw new ApiError(detail, res.status);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  signup: (payload: SignupPayload) =>
    request<User>("/api/auth/signup", { method: "POST", body: JSON.stringify(payload) }),

  login: (payload: LoginPayload) =>
    request<TokenResponse>("/api/auth/login", { method: "POST", body: JSON.stringify(payload) }),

  me: () => request<User>("/api/auth/me"),

  lessons: () => request<Lesson[]>("/api/lessons"),

  updateLessonProgress: (lessonId: number, percent: number) =>
    request<Lesson>(`/api/lessons/${lessonId}/progress`, {
      method: "POST",
      body: JSON.stringify({ percent }),
    }),

  profile: () => request<Profile>("/api/profile"),

  contact: (payload: ContactPayload) =>
    request<ContactResponse>("/api/contact", { method: "POST", body: JSON.stringify(payload) }),

  run: (code: string) =>
    request<RunResult>("/api/run", { method: "POST", body: JSON.stringify({ code }) }),

  hint: (code: string, output: string[], error: string | null) =>
    request<HintResponse>("/api/hint", {
      method: "POST",
      body: JSON.stringify({ code, output, error }),
    }),
};
