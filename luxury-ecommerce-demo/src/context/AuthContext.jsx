import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Rehydrate from local storage
    try {
      const storedUser = window.localStorage.getItem("epic_og_user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.warn("Error reading user from LocalStorage", error);
      return null;
    }
  });

  // Sync with LocalStorage
  useEffect(() => {
    if (user) {
      window.localStorage.setItem("epic_og_user", JSON.stringify(user));
    } else {
      window.localStorage.removeItem("epic_og_user");
    }
  }, [user]);

  const login = (email, password) => {
    // Mock user login
    if (email && password) {
      setUser({ email, name: email.split("@")[0], isAuthenticated: true });
      return true;
    }
    return false;
  };

  const signup = (name, email, password) => {
    // Mock user signup
    if (name && email && password) {
      setUser({ email, name, isAuthenticated: true });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
