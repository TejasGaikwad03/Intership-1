import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { api } from "@/services/api";
import { toast } from "sonner";

interface User {
    id: string;
    name: string;
    email: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check local storage for user
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        try {
            const data = await api.login(email, password);
            setUser(data);
            localStorage.setItem("user", JSON.stringify(data));
            toast.success("Logged in successfully");
        } catch (error) {
            toast.error((error as Error).message);
            throw error;
        }
    };

    const register = async (name: string, email: string, password: string) => {
        try {
            const data = await api.register(name, email, password);
            setUser(data);
            localStorage.setItem("user", JSON.stringify(data));
            toast.success("Registered successfully");
        } catch (error) {
            toast.error((error as Error).message);
            throw error;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
        toast.success("Logged out");
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
