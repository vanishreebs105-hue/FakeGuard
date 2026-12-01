import axios from "axios";

const API_BASE = "https://fakeguard-fj8i.onrender.com";
const TOKEN_KEY = "fakeguard_token";
const USER_KEY = "fakeguard_user";

export interface AuthUser {
  id: number;
  username: string;
  email?: string | null;
  full_name?: string | null;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: AuthUser;
}

export interface OTPResponse {
  message: string;
  email_hint: string;
  email:string;
  expires_in_minutes: number;
}

/* ─── Token + user storage ───────────────────── */

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function getUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveAuth(token: string, user: AuthUser) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

/* ─── Legacy API calls (no OTP) ─────────────── */

export async function loginDirect(
  username: string,
  password: string
): Promise<AuthResponse> {
  const { data } = await axios.post<AuthResponse>(
    `${API_BASE}/api/auth/login`,
    { username, password }
  );
  saveAuth(data.access_token, data.user);
  return data;
}

export async function registerDirect(payload: {
  username: string;
  password: string;
  email?: string;
  full_name?: string;
}): Promise<AuthResponse> {
  const { data } = await axios.post<AuthResponse>(
    `${API_BASE}/api/auth/register`,
    payload
  );
  saveAuth(data.access_token, data.user);
  return data;
}

/* ─── OTP-based Registration ────────────────── */

export async function registerInit(payload: {
  username: string;
  password: string;
  email: string;
  full_name?: string;
}): Promise<OTPResponse> {
  const { data } = await axios.post<OTPResponse>(
    `${API_BASE}/api/auth/register-init`,
    payload
  );
  return data;
}

export async function registerVerify(
  email: string,
  otpCode: string
): Promise<AuthResponse> {
  const { data } = await axios.post<AuthResponse>(
    `${API_BASE}/api/auth/register-verify`,
    { email, otp_code: otpCode }
  );
  saveAuth(data.access_token, data.user);
  return data;
}

/* ─── OTP-based Login ───────────────────────── */

export async function loginInit(
  username: string,
  password: string
): Promise<OTPResponse> {
  const { data } = await axios.post<OTPResponse>(
    `${API_BASE}/api/auth/login-init`,
    { username, password }
  );
  return data;
}

export async function loginVerify(
  email: string,
  otpCode: string
): Promise<AuthResponse> {
  const { data } = await axios.post<AuthResponse>(
    `${API_BASE}/api/auth/login-verify`,
    { email, otp_code: otpCode }
  );
  saveAuth(data.access_token, data.user);
  return data;
}

/* ─── Current user ──────────────────────────── */

export async function fetchMe(): Promise<AuthUser> {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");
  const { data } = await axios.get<AuthUser>(`${API_BASE}/api/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
}