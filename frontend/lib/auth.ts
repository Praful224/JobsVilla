export type AuthRole = "candidate" | "mentor" | "admin";

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: AuthRole;
  created_at: string;
};

export type AuthResponse = {
  access_token: string;
  token_type: string;
  user: AuthUser;
};

export function saveAuthSession(session: AuthResponse) {
  window.localStorage.setItem("jobsvilla_token", session.access_token);
  window.localStorage.setItem("jobsvilla_user", JSON.stringify(session.user));
}

export function getAuthUser(): AuthUser | null {
  if (typeof window === "undefined") {
    return null;
  }

  const value = window.localStorage.getItem("jobsvilla_user");
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as AuthUser;
  } catch {
    return null;
  }
}

export function clearAuthSession() {
  window.localStorage.removeItem("jobsvilla_token");
  window.localStorage.removeItem("jobsvilla_user");
}
