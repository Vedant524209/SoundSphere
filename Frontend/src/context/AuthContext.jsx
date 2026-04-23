import { createContext, useContext, useEffect, useState } from "react";
import client from "../api/client";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const login = async (data) => {
        const res = await client.post("/auth/login", data);
        // My backend returns { message, user, token }
        setUser(res.data.user);
    };

    const register = async (data) => {
        const res = await client.post("/auth/register", data);
        setUser(res.data.user);
    };

    const logout = async () => {
        await client.post("/auth/logout");
        setUser(null);
    };

    const fetchUser = async () => {
        try {
            const res = await client.get("/auth/me");
            // /auth/me returns the user object directly minus password
            setUser(res.data);
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    return (
        <AuthContext.Provider
            value={{ user, login, register, logout, loading }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
