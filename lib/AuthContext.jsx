"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const checkSession = async () => {
            try {
                const token = sessionStorage.getItem("kaagaz_token");
                if (token) {
                    const res = await fetch(`/api/auth/profile`, {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });
                    if (res.ok) {
                        const data = await res.json();
                        setUser(data);
                    } else {
                        // If token is invalid/expired, clear it
                        sessionStorage.removeItem("kaagaz_token");
                    }
                }
            } catch (e) {
                console.warn("Session verification failed", e);
            } finally {
                setLoading(false);
            }
        };

        checkSession();
    }, []);

    const login = async (email, password) => {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data?.message || "Login failed");
        }

        // Store token in sessionStorage (cleared on browser/tab close)
        if (data.token) {
            sessionStorage.setItem("kaagaz_token", data.token);
        }

        setUser(data.user);
        return data;
    };

    const register = async (email, password, metadata = {}) => {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email,
                password,
                name: metadata.name,
                mobile: metadata.mobile,
                facultyCode: metadata.facultyCode,
                role: metadata.role,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data?.message || "Registration failed");
        }

        if (data.token) {
            sessionStorage.setItem("kaagaz_token", data.token);
        }

        setUser(data.user);
        return data;
    };

    const logout = async () => {
        // No need for backend logout call since we're using stateless JWTs now
        sessionStorage.removeItem("kaagaz_token");
        setUser(null);
        router.push("/login");
    };

    const updateUser = (userData) => {
        setUser(prev => ({ ...prev, ...userData }));
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
