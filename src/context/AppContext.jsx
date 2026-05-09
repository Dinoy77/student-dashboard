import React, { createContext, useContext, useState } from "react";
import { USERS } from "../data/mockData";

const AuthContext = createContext(null);
const ThemeContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const login = (email, password) => {
    const found = USERS.find((u) => u.email === email && u.password === password);
    if (found) { setUser(found); setError(""); return true; }
    else { setError("Invalid email or password."); return false; }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);
  const toggle = () => setDark((d) => !d);
  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
export const useTheme = () => useContext(ThemeContext);
