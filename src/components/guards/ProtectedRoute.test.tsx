import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from '@/components/guards/ProtectedRoute';
import { AuthContext } from '@/contexts/AuthContext';
import { Role } from '@/types';

const MockAuthProvider = ({ isAuthenticated, children }: { isAuthenticated: boolean; children: React.ReactNode }) => {
    const mockUser = isAuthenticated ? {
        id: 1,
        email: 'test@example.com',
        role: Role.Admin,
        tenant_id: 1,
    } : null;

    return (
        <AuthContext.Provider
            value={{
                user: mockUser,
                loading: false,
                error: null,
                login: vi.fn(),
                logout: vi.fn(),
                isAuthenticated,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

describe('ProtectedRoute', () => {
    it('redirects unauthenticated users to login', () => {
        render(
            <BrowserRouter>
                <MockAuthProvider isAuthenticated={false}>
                    <Routes>
                        <Route path="/login" element={<div>Login Page</div>} />
                        <Route
                            path="/"
                            element={
                                <ProtectedRoute>
                                    <div>Protected Content</div>
                                </ProtectedRoute>
                            }
                        />
                    </Routes>
                </MockAuthProvider>
            </BrowserRouter>
        );

        expect(screen.getByText('Login Page')).toBeInTheDocument();
        expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    });

    it('allows authenticated users to access protected routes', () => {
        render(
            <BrowserRouter>
                <MockAuthProvider isAuthenticated={true}>
                    <Routes>
                        <Route path="/login" element={<div>Login Page</div>} />
                        <Route
                            path="/"
                            element={
                                <ProtectedRoute>
                                    <div>Protected Content</div>
                                </ProtectedRoute>
                            }
                        />
                    </Routes>
                </MockAuthProvider>
            </BrowserRouter>
        );

        expect(screen.getByText('Protected Content')).toBeInTheDocument();
        expect(screen.queryByText('Login Page')).not.toBeInTheDocument();
    });
});
