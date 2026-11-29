
import React, {
  createContext,
  useContext,
  useState
} from "react";

import {
  registerUser as registerAPI,
  loginUser as loginAPI
} from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(
    () => localStorage.getItem("token") || null
  );

  const [loading, setLoading] = useState(false);

  // Save authentication data
  const saveAuthData = (response) => {
    if (response?.success && response?.token && response?.user) {
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      setToken(response.token);
      setUser(response.user);
    }
  };

  // Register
  const register = async (userData) => {
    setLoading(true);

    try {
      const response = await registerAPI(userData);
      saveAuthData(response);
      return response;
    } finally {
      setLoading(false);
    }
  };

  // Login
  const login = async (userData) => {
    setLoading(true);

    try {
      const response = await loginAPI(userData);
      saveAuthData(response);
      return response;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: Boolean(token && user),
    register,
    login,
    logout,
    setUser
  };

  return (
    <AuthContext.Provider value={value}>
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

export default AuthContext;
