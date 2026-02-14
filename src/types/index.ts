// ============================================================
// Authentication Types
// ============================================================

export interface AuthResponse {
    access_token: string;
    refresh_token: string;
    token_type: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RefreshRequest {
    refresh_token: string;
}

export interface LogoutRequest {
    refresh_token: string;
}

export enum Role {
    Admin = 'admin',
    Manager = 'manager',
    Executive = 'executive',
    Viewer = 'viewer',
}

export interface User {
    id: number;
    email: string;
    role: Role;
    tenant_id: number;
    name?: string;
}

// ============================================================
// Dashboard Types
// ============================================================

export interface KPIMetrics {
    posts: number;
    shares: number;
    retweets: number;
    replies: number;
    comments: number;
    likes: number;
    follows: number;
}

export interface TargetMetric {
    value: number;
    achieved: boolean;
}

export interface ExecutiveDashboard {
    executive_id: number;
    executive_name: string;
    today: KPIMetrics;
    last_7_days: KPIMetrics;
    targets: {
        posts: TargetMetric;
        shares: TargetMetric;
        retweets: TargetMetric;
        replies: TargetMetric;
        comments: TargetMetric;
        likes: TargetMetric;
        follows: TargetMetric;
    };
    last_sync_at: string;
}

export interface LeaderboardEntry {
    executive_id: number;
    executive_name: string;
    total_posts: number;
    total_engagement: number;
}

export interface UnderTargetEntry {
    executive_id: number;
    executive_name: string;
    kpi: string;
    current: number;
    target: number;
    gap: number;
}

export interface TeamDashboard {
    team_id: number;
    team_name: string;
    leaderboard: LeaderboardEntry[];
    under_target: UnderTargetEntry[];
}

export interface CampaignDashboard {
    tenant_id: number;
    tenant_name: string;
    total_executives: number;
    total_posts_7d: number;
    total_engagement_7d: number;
    avg_posts_per_executive_7d: number;
    executives_on_target: number;
    executives_under_target: number;
}

// ============================================================
// API Error Types
// ============================================================

export interface ApiError {
    detail: string;
    status?: number;
}

// ============================================================
// Common Types
// ============================================================

export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    page_size: number;
}
