export interface User {
  id: number;
  username: string;
  email: string;
  name: string;
  avatarEmoji: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface SignupPayload {
  username: string;
  email: string;
  password: string;
  confirm: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Lesson {
  id: number;
  number: number;
  title: string;
  description: string;
  difficulty: Difficulty;
  percent: number;
  completed: boolean;
}

export interface Badge {
  emoji: string;
  label: string;
  locked: boolean;
}

export interface Profile {
  name: string;
  avatarEmoji: string;
  xp: number;
  level: number;
  xpToNext: number;
  badges: Badge[];
  completedLessons: string[];
  weeklyXp: number[];
}

export interface ConsoleLine {
  text: string;
  type: "ok" | "err";
}

export interface RunResult {
  output: ConsoleLine[];
  mascotLine: string;
}

export interface HintResponse {
  hint: string;
  source: "ai" | "fallback";
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export interface ContactResponse {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
}
