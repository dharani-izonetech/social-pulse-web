import { jwtDecode } from 'jwt-decode';
import { User, Role } from '@/types';

interface JWTPayload {
    sub: string; // user email
    user_id: number;
    role: string;
    tenant_id: number;
    exp: number;
}

/**
 * Decode JWT token to extract user information
 */
export const decodeToken = (token: string): User | null => {
    try {
        const decoded = jwtDecode<JWTPayload>(token);
        return {
            id: decoded.user_id,
            email: decoded.sub,
            role: decoded.role as Role,
            tenant_id: decoded.tenant_id,
        };
    } catch (error) {
        console.error('Failed to decode token:', error);
        return null;
    }
};

/**
 * Check if token is expired
 */
export const isTokenExpired = (token: string): boolean => {
    try {
        const decoded = jwtDecode<JWTPayload>(token);
        const currentTime = Date.now() / 1000;
        return decoded.exp < currentTime;
    } catch (error) {
        return true;
    }
};

/**
 * Format date for display
 */
export const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleString();
};

/**
 * Format relative time (e.g., "2 minutes ago")
 */
export const formatRelativeTime = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? 's' : ''} ago`;

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;

    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
};
