import React, { useState, useEffect } from "react";
import AuthContext from "./AuthContext";
import axios from "axios";

function AuthContextProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Register new user
  async function register(credentials) {
    try {
      setLoading(true);
      const response = await axios.post("http://localhost:8087/user/register", credentials);
      setUser(response.data.user); 
      setError(null);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
      return false;
    } finally {
      setLoading(false);
    }
  }

  // Login existing user
  async function login(credentials) {
    try {
      setLoading(true);
      const response = await axios.post("http://localhost:8087/user/login", credentials);
      setUser(response.data.user);
      localStorage.setItem("token", response.data.token); 
      setError(null);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
      return false;
    } finally {
      setLoading(false);
    }
  }

  // Logout user
  function logout() {
    setUser(null);
    localStorage.removeItem("token");
  }

  // Auto-load user if token exists
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios
        .get("http://localhost:8087/user/me", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setUser(res.data.user))
        .catch(() => logout());
    }
  }, []);

  const sharedData = {
    user,
    loading,
    error,
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={sharedData}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContextProvider;