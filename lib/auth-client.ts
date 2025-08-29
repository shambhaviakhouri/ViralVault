export type Role = "admin" | "user"
export type Session = { email: string; role: Role; createdAt: number }

const SESSION_KEY = "session"

export function getSession(): Session | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as Session) : null
  } catch {
    return null
  }
}

export function setSession(s: Session) {
  if (typeof window === "undefined") return
  localStorage.setItem(SESSION_KEY, JSON.stringify(s))
  window.dispatchEvent(new CustomEvent("session-changed"))
}

export function clearSession() {
  if (typeof window === "undefined") return
  localStorage.removeItem(SESSION_KEY)
  window.dispatchEvent(new CustomEvent("session-changed"))
}

export async function login(email: string, _password: string, role: Role) {
  const s: Session = { email, role, createdAt: Date.now() }
  setSession(s)
  return s
}

export async function signup(email: string, _password: string, role: Role) {
  const s: Session = { email, role, createdAt: Date.now() }
  setSession(s)
  return s
}
