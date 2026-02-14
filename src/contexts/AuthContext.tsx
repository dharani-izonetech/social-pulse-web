import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types';
import { login as loginApi, logout as logoutApi } from '@/api/auth';
import { decodeToken } from '@/utils/auth';
import { handleApiError } from '@/api/client';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // On mount, try to restore session from stored token
    useEffect(() => {
        const initializeAuth = () => {
            const accessToken = sessionStorage.getItem('access_token');
            const refreshToken = localStorage.getItem('refresh_token');

            if (accessToken && refreshToken) {
                const decoded = decodeToken(accessToken);
                if (decoded) {
                    setUser(decoded);
                } else {
                    // Token invalid, clear storage
                    sessionStorage.removeItem('access_token');
                    localStorage.removeItem('refresh_token');
                }
            }
            setLoading(false);
        };

        initializeAuth();
    }, []);

    const login = async (email: string, password: string) => {
        try {
            setLoading(true);
            setError(null);

            const response = await loginApi(email, password);

            // Store tokens
            sessionStorage.setItem('access_token', response.access_token);
            localStorage.setItem('refresh_token', response.refresh_token);

            // Decode and set user
            const decoded = decodeToken(response.access_token);
            if (decoded) {
                setUser(decoded);
            }
        } catch (err) {
            const apiError = handleApiError(err);
            setError(apiError.detail);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            const refreshToken = localStorage.getItem('refresh_token');
            if (refreshToken) {
                await logoutApi(refreshToken);
            }
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            // Clear tokens and user state regardless of API response
            sessionStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            setUser(null);
        }
    };

    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                error,
                login,
                logout,
                isAuthenticated,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
