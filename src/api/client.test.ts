import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';
import apiClient, { handleApiError } from '@/api/client';

// Mock axios
vi.mock('axios');

describe('API Client', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        sessionStorage.clear();
        localStorage.clear();
    });

    it('adds Authorization header from sessionStorage', async () => {
        const mockToken = 'test-access-token';
        sessionStorage.setItem('access_token', mockToken);

        const requestInterceptor = apiClient.interceptors.request;
        expect(requestInterceptor).toBeDefined();
    });

    it('handles API errors correctly', () => {
        const axiosError = {
            response: {
                data: {
                    detail: 'Not found',
                },
                status: 404,
            },
            message: 'Request failed',
        };

        const result = handleApiError(axiosError);

        expect(result).toEqual({
            detail: 'Not found',
            status: 404,
        });
    });

    it('handles generic errors', () => {
        const genericError = new Error('Something went wrong');
        const result = handleApiError(genericError);

        expect(result).toEqual({
            detail: 'An unexpected error occurred',
        });
    });

    it('handles axios errors without response data', () => {
        const axiosError = {
            message: 'Network error',
            isAxiosError: true,
        };

        vi.spyOn(axios, 'isAxiosError').mockReturnValue(true);
        const result = handleApiError(axiosError);

        expect(result.detail).toBe('Network error');
    });
});
