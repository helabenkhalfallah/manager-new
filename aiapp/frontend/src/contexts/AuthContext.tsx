import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import type { AuthState, OvhUser } from "../types/auth.types";
import { ovhDirectGet } from "../services/api";

interface AuthContextType extends AuthState {
    checkAuth: () => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<AuthState>({
        isAuthenticated: false,
        isLoading: true,
        user: null,
        credentials: null,
        error: null,
    });

    const checkAuth = useCallback(async () => {
        console.log('[AuthContext] Checking authentication...');
        setState((s) => ({ ...s, isLoading: true, error: null }));

        try {
            // Call /me via cookie-based auth
            console.log('[AuthContext] Calling /api/apiv6/me...');
            const user = await ovhDirectGet<OvhUser>("/me", { skipAuthRedirect: true });

            console.log('[AuthContext] Authentication successful:', user);
            setState({
                isAuthenticated: true,
                isLoading: false,
                user,
                credentials: null,
                error: null,
            });
        } catch (err) {
            console.error('[AuthContext] Authentication failed:', err);
            setState({
                isAuthenticated: false,
                isLoading: false,
                user: null,
                credentials: null,
                error: null,
            });
        }
    }, []);

    const logout = useCallback(() => {
        // Clear session by redirecting to auth (which will clear cookies)
        window.location.href = "https://www.ovh.com/auth/logout";
    }, []);

    // Check auth on mount
    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    return (
        <AuthContext.Provider value={{ ...state, checkAuth, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
}
