import apiClient from './client';
import { ExecutiveDashboard, TeamDashboard, CampaignDashboard } from '@/types';

/**
 * Get executive dashboard data
 */
export const getExecutiveDashboard = async (executiveId: number): Promise<ExecutiveDashboard> => {
    const response = await apiClient.get<ExecutiveDashboard>(`/dashboards/executive/${executiveId}`);
    return response.data;
};

/**
 * Get team dashboard data
 */
export const getTeamDashboard = async (teamId: number): Promise<TeamDashboard> => {
    const response = await apiClient.get<TeamDashboard>(`/dashboards/team/${teamId}`);
    return response.data;
};

/**
 * Get campaign dashboard data
 */
export const getCampaignDashboard = async (): Promise<CampaignDashboard> => {
    const response = await apiClient.get<CampaignDashboard>('/dashboards/campaign');
    return response.data;
};
