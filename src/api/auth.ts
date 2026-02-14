import apiClient from './client';
import { AuthResponse, LoginRequest, RefreshRequest, LogoutRequest } from '@/types';

/**
 * Login with email and password
 */
export const login = async (email: string, password: string): Promise<AuthResponse> => {
    const payload: LoginRequest = { email, password };
    const response = await apiClient.post<AuthResponse>('/auth/login', payload);
    return response.data;
};

/**
 * Refresh access token using refresh token
 */
export const refreshToken = async (refreshToken: string): Promise<AuthResponse> => {
    const payload: RefreshRequest = { refresh_token: refreshToken };
    const response = await apiClient.post<AuthResponse>('/auth/refresh', payload);
    return response.data;
};

/**
 * Logout and revoke refresh token
 */
export const logout = async (refreshToken: string): Promise<{ message: string }> => {
    const payload: LogoutRequest = { refresh_token: refreshToken };
    const response = await apiClient.post<{ message: string }>('/auth/logout', payload);
    return response.data;
};
