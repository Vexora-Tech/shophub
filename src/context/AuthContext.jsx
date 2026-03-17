import { useState, createContext } from "react";

export const AuthContext = createContext(null);    

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function signUp(email, password) {
    const existing = JSON.parse(localStorage.getItem("users") || "[]"); 

    const alreadyExists = existing.some((u) => u.email === email);
    if (alreadyExists) throw new Error("User already exists");

    const newUser = { email, password };
    existing.push(newUser);
    localStorage.setItem("users", JSON.stringify(existing));
  }

  function login(email, password) {                
    const existing = JSON.parse(localStorage.getItem("users") || "[]");

    const match = existing.find(
      (u) => u.email === email && u.password === password
    );
    if (!match) throw new Error("Invalid credentials");

    setUser(match);
    return match;
  }

  return (
    <AuthContext.Provider value={{ user, signUp, login }}>
      {children}
    </AuthContext.Provider>
  );
}