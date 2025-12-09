// Updated AuthContext.js
import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // Add if needed for logout navigation

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // Optional: for redirect after logout
  const API_BASE_URL = "http://localhost:3004/api/v1";

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/user/me`, {
          withCredentials: true,
        });
        // Handle both possible response structures: response.data.user or response.data.message
        const fetchedUser = response.data.user || response.data.message;
        if (response.data.success && fetchedUser) {
          setUser(fetchedUser);
        } else {
          // Fallback: check localStorage if server fetch fails (for persistence)
          const storedUser = localStorage.getItem("user");
          if (storedUser) {
            try {
              setUser(JSON.parse(storedUser));
            } catch (e) {
              console.error("Invalid stored user data");
            }
          } else {
            setUser(null);
          }
        }
      } catch (error) {
        console.log("Auth check failed, falling back to localStorage");
        // Fallback to localStorage for persistence if server is unavailable
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          try {
            setUser(JSON.parse(storedUser));
          } catch (e) {
            console.error("Invalid stored user data");
          }
        } else {
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const logoutUser = async () => {
    try {
      await axios.post(`${API_BASE_URL}/user/logout`, {}, { withCredentials: true });
      setUser(null);
      localStorage.removeItem("user"); // Clear localStorage
      navigate("/"); // Optional: redirect to home
    } catch (error) {
      console.error("Logout failed:", error);
      // Even if server fails, clear local state and storage
      setUser(null);
      localStorage.removeItem("user");
      navigate("/");
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, setUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);