import { useState, createContext } from "react";

export const AuthContext = createContext(null);

const USERS_KEY = "users";
const SESSION_KEY = "shophub-session";

// Demo-only auth: accounts live in localStorage, there is no backend.
// The UI labels this honestly wherever it matters.
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const email = localStorage.getItem(SESSION_KEY);
    return email ? { email } : null;
  });

  function startSession(email) {
    localStorage.setItem(SESSION_KEY, email);
    setUser({ email });
  }

  function signUp(email, password) {
    const existing = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    const alreadyExists = existing.some((u) => u.email === email);
    if (alreadyExists) {
      throw new Error("An account with this email already exists. Try logging in.");
    }
    existing.push({ email, password });
    localStorage.setItem(USERS_KEY, JSON.stringify(existing));
    startSession(email);
  }

  function login(email, password) {
    const existing = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    const match = existing.find(
      (u) => u.email === email && u.password === password
    );
    if (!match) {
      throw new Error(
        "Invalid email or password. If you are new here, create an account first."
      );
    }
    startSession(match.email);
    return match;
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signUp, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
