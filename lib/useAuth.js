'use client';

import { useState, useEffect } from "react";
import { getAuthUser } from "./mockData";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate loading user from localStorage or session
    const storedUser = localStorage.getItem("kaagaz_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        setError("Failed to load user data");
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);

    return new Promise((resolve) => {
      setTimeout(() => {
        // 1. Check hardcoded mock users
        let foundUser = getAuthUser(email);
        let isValid = false;

        if (foundUser) {
          const isAdmin = foundUser.role === "admin";
          isValid = (isAdmin && password === "Alexa@123") || (!isAdmin && password === "demo");
        }

        // 2. Check registered users in localStorage
        if (!isValid) {
          const registeredUsers = JSON.parse(localStorage.getItem("registered_users") || "[]");
          const localUser = registeredUsers.find(u => u.email === email && u.password === password);
          if (localUser) {
            foundUser = localUser;
            isValid = true;
          }
        }

        if (isValid && foundUser) {
          setUser(foundUser);
          localStorage.setItem("kaagaz_user", JSON.stringify(foundUser));
          setLoading(false);
          resolve({ success: true, user: foundUser });
        } else {
          setError("Invalid email or password");
          setLoading(false);
          resolve({ success: false, error: "Invalid credentials" });
        }
      }, 500);
    });
  };

  const register = async (userData) => {
    setLoading(true);
    setError(null);

    return new Promise((resolve) => {
      setTimeout(() => {
        const registeredUsers = JSON.parse(localStorage.getItem("registered_users") || "[]");

        // Check if user already exists
        if (registeredUsers.some(u => u.email === userData.email) || getAuthUser(userData.email)) {
          setError("User already exists");
          setLoading(false);
          resolve({ success: false, error: "User already exists" });
          return;
        }

        const newUser = {
          ...userData,
          id: `user_${Date.now()}`,
          role: "faculty", // Default role
          createdAt: new Date().toISOString()
        };

        registeredUsers.push(newUser);
        localStorage.setItem("registered_users", JSON.stringify(registeredUsers));

        // Auto login
        setUser(newUser);
        localStorage.setItem("kaagaz_user", JSON.stringify(newUser));

        setLoading(false);
        resolve({ success: true, user: newUser });
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("kaagaz_user");
  };

  return {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };
};
