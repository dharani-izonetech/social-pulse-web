import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { ExecutiveDashboardPage } from '@/pages/dashboards/ExecutiveDashboard';
import * as dashboardsApi from '@/api/dashboards';

// Mock the API
vi.mock('@/api/dashboards');

describe('ExecutiveDashboardPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders loading state initially', () => {
        vi.spyOn(dashboardsApi, 'getExecutiveDashboard').mockImplementation(
            () => new Promise(() => { }) // Never resolves
        );

        render(<ExecutiveDashboardPage />);

        expect(screen.getByText(/loading/i)).toBeInTheDocument();
    });

    it('renders dashboard with KPI data', async () => {
        const mockData = {
            executive_id: 1,
            executive_name: 'John Doe',
            today: {
                posts: 5,
                shares: 2,
                retweets: 3,
                replies: 1,
                comments: 4,
                likes: 10,
                follows: 2,
            },
            last_7_days: {
                posts: 35,
                shares: 14,
                retweets: 21,
                replies: 7,
                comments: 28,
                likes: 70,
                follows: 14,
            },
            targets: {
                posts: { value: 30, achieved: true },
                shares: { value: 10, achieved: true },
                retweets: { value: 15, achieved: true },
                replies: { value: 5, achieved: true },
                comments: { value: 20, achieved: true },
                likes: { value: 50, achieved: true },
                follows: { value: 10, achieved: true },
            },
            last_sync_at: '2026-02-11T07:15:23Z',
        };

        vi.spyOn(dashboardsApi, 'getExecutiveDashboard').mockResolvedValue(mockData);

        render(<ExecutiveDashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('John Doe')).toBeInTheDocument();
            expect(screen.getByText('Executive Dashboard')).toBeInTheDocument();
        });

        // Check if KPI cards are rendered
        expect(screen.getByText('Posts')).toBeInTheDocument();
        expect(screen.getByText('Likes')).toBeInTheDocument();
        expect(screen.getByText('Follows')).toBeInTheDocument();
    });

    it('displays error state on API failure', async () => {
        vi.spyOn(dashboardsApi, 'getExecutiveDashboard').mockRejectedValue(
            new Error('Network error')
        );

        render(<ExecutiveDashboardPage />);

        await waitFor(() => {
            expect(screen.getByText(/error/i)).toBeInTheDocument();
        });
    });

    it('displays last updated timestamp', async () => {
        const mockData = {
            executive_id: 1,
            executive_name: 'John Doe',
            today: {
                posts: 5,
                shares: 2,
                retweets: 3,
                replies: 1,
                comments: 4,
                likes: 10,
                follows: 2,
            },
            last_7_days: {
                posts: 35,
                shares: 14,
                retweets: 21,
                replies: 7,
                comments: 28,
                likes: 70,
                follows: 14,
            },
            targets: {
                posts: { value: 30, achieved: true },
                shares: { value: 10, achieved: true },
                retweets: { value: 15, achieved: true },
                replies: { value: 5, achieved: true },
                comments: { value: 20, achieved: true },
                likes: { value: 50, achieved: true },
                follows: { value: 10, achieved: true },
            },
            last_sync_at: '2026-02-11T07:15:23Z',
        };

        vi.spyOn(dashboardsApi, 'getExecutiveDashboard').mockResolvedValue(mockData);

        render(<ExecutiveDashboardPage />);

        await waitFor(() => {
            expect(screen.getByText(/last updated:/i)).toBeInTheDocument();
        });
    });
});
