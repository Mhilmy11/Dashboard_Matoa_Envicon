import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const DUMMY_USER = {
  email: "admin@dashboard.com",
  password: "Admin123!",
  name: "Administrator",
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem("admin_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email, password) => {
    if (email === DUMMY_USER.email && password === DUMMY_USER.password) {
      const userData = {
        email: DUMMY_USER.email,
        name: DUMMY_USER.name,
      };

      sessionStorage.setItem("admin_user", JSON.stringify(userData));

      setUser(userData);
      return { success: true };
    }

    return {
      success: false,
      message: "Email atau password yang kamu masukkan salah.",
    };
  };

  const logout = () => {
    sessionStorage.removeItem("admin_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
