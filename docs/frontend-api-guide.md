# Frontend API Integration Guide

Complete guide for integrating with the Campaign Social Activity Tracker backend API.

## Base Configuration

### API Base URL
```
http://localhost:8000
```

### API Version
```
v1
```

### CORS
The API is configured to accept requests from `http://localhost:3000` by default.  
To modify, update `CORS_ORIGINS` in the backend `.env` file.

---

## Authentication Flow

### JWT Token Management

The API uses JWT tokens with a dual-token system:
- **Access Token**: Short-lived (30 minutes), used for API requests
- **Refresh Token**: Long-lived (7 days), used to obtain new access tokens

**Token Rotation**: When refreshing, the old refresh token is revoked and a new one is issued.

---

## API Endpoints

### 1. Login

**Endpoint:** `POST /api/v1/auth/login`

**Description:** Authenticate user and receive JWT tokens.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "admin@campaign.com",
  "password": "admin123"
}
```

**Success Response (200 OK):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

**Error Response (401 Unauthorized):**
```json
{
  "detail": "Incorrect email or password"
}
```

**Frontend Implementation:**
- Store `access_token` in memory or sessionStorage
- Store `refresh_token` in localStorage (for persistence)
- Set Authorization header for all subsequent requests

---

### 2. Refresh Token

**Endpoint:** `POST /api/v1/auth/refresh`

**Description:** Obtain new access and refresh tokens using existing refresh token.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response (200 OK):**
```json
{
  "access_token": "new_access_token...",
  "refresh_token": "new_refresh_token...",
  "token_type": "bearer"
}
```

**Error Response (401 Unauthorized):**
```json
{
  "detail": "Refresh token not found or already revoked"
}
```

**Important Notes:**
- Old refresh token is automatically revoked (rotation pattern)
- Always update both tokens in storage
- If refresh fails, redirect user to login

---

### 3. Logout

**Endpoint:** `POST /api/v1/auth/logout`

**Description:** Revoke refresh token and end session.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response (200 OK):**
```json
{
  "message": "Successfully logged out"
}
```

**Frontend Implementation:**
- Clear all stored tokens
- Redirect to login page

---

### 4. Executive Dashboard

**Endpoint:** `GET /api/v1/dashboards/executive/{executive_id}`

**Description:** Get KPI summary for a specific executive.

**Request Headers:**
```
Authorization: Bearer {access_token}
```

**URL Parameters:**
- `executive_id` (integer): ID of the executive

**Success Response (200 OK):**
```json
{
  "executive_id": 1,
  "executive_name": "John Doe",
  "today": {
    "posts": 5,
    "shares": 2,
    "retweets": 3,
    "replies": 1,
    "comments": 4,
    "likes": 10,
    "follows": 2
  },
  "last_7_days": {
    "posts": 35,
    "shares": 14,
    "retweets": 21,
    "replies": 7,
    "comments": 28,
    "likes": 70,
    "follows": 14
  },
  "targets": {
    "posts": {
      "value": 30,
      "achieved": true
    },
    "shares": {
      "value": 10,
      "achieved": true
    },
    "retweets": {
      "value": 15,
      "achieved": true
    },
    "replies": {
      "value": 5,
      "achieved": true
    },
    "comments": {
      "value": 20,
      "achieved": true
    },
    "likes": {
      "value": 50,
      "achieved": true
    },
    "follows": {
      "value": 10,
      "achieved": true
    }
  },
  "last_sync_at": "2026-02-11T07:15:23Z"
}
```

**Error Responses:**

*400 Bad Request:*
```json
{
  "detail": "User not assigned to a tenant"
}
```

*401 Unauthorized:*
```json
{
  "detail": "Invalid authentication credentials"
}
```

*403 Forbidden:*
```json
{
  "detail": "Missing required permissions: dashboard:view"
}
```

*404 Not Found:*
```json
{
  "detail": "Executive not found or access denied"
}
```

---

### 5. Team Dashboard

**Endpoint:** `GET /api/v1/dashboards/team/{team_id}`

**Description:** Get team leaderboard and under-target executives.

**Request Headers:**
```
Authorization: Bearer {access_token}
```

**URL Parameters:**
- `team_id` (integer): ID of the team

**Success Response (200 OK):**
```json
{
  "team_id": 1,
  "team_name": "Regional Leaders",
  "leaderboard": [
    {
      "executive_id": 1,
      "executive_name": "John Doe",
      "total_posts": 35,
      "total_engagement": 140
    },
    {
      "executive_id": 2,
      "executive_name": "Jane Smith",
      "total_posts": 28,
      "total_engagement": 112
    }
  ],
  "under_target": [
    {
      "executive_id": 3,
      "executive_name": "Bob Johnson",
      "kpi": "posts",
      "current": 15,
      "target": 30,
      "gap": 15
    }
  ]
}
```

**Error Responses:**
- Same as Executive Dashboard endpoint

---

### 6. Campaign Dashboard

**Endpoint:** `GET /api/v1/dashboards/campaign`

**Description:** Get campaign-wide overview statistics.

**Request Headers:**
```
Authorization: Bearer {access_token}
```

**Success Response (200 OK):**
```json
{
  "tenant_id": 1,
  "tenant_name": "Q1 2026 Campaign",
  "total_executives": 30,
  "total_posts_7d": 1050,
  "total_engagement_7d": 4200,
  "avg_posts_per_executive_7d": 35.0,
  "executives_on_target": 25,
  "executives_under_target": 5
}
```

**Error Responses:**
- Same as Executive Dashboard endpoint

---

### 7. Health Check

**Endpoint:** `GET /health`

**Description:** Check API status (no authentication required).

**Success Response (200 OK):**
```json
{
  "status": "ok",
  "version": "1.0.0"
}
```

---

## Implementation Examples

### JavaScript/TypeScript with Axios

#### Setup API Client

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor: Add token to all requests
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Response interceptor: Handle 401 errors with token refresh
api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const { data } = await axios.post('http://localhost:8000/api/v1/auth/refresh', {
          refresh_token: refreshToken
        });
        
        // Update tokens
        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('refresh_token', data.refresh_token);
        
        // Retry original request with new token
        originalRequest.headers.Authorization = `Bearer ${data.access_token}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed - redirect to login
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;
```

#### Login Function

```javascript
export const login = async (email, password) => {
  try {
    const response = await axios.post('http://localhost:8000/api/v1/auth/login', {
      email,
      password
    });
    
    const { access_token, refresh_token } = response.data;
    
    // Store tokens
    localStorage.setItem('access_token', access_token);
    localStorage.setItem('refresh_token', refresh_token);
    
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
```

#### Logout Function

```javascript
export const logout = async () => {
  try {
    const refreshToken = localStorage.getItem('refresh_token');
    
    await api.post('/api/v1/auth/logout', {
      refresh_token: refreshToken
    });
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    // Clear tokens regardless of API response
    localStorage.clear();
    window.location.href = '/login';
  }
};
```

#### Fetch Executive Dashboard

```javascript
export const getExecutiveDashboard = async (executiveId) => {
  try {
    const response = await api.get(`/api/v1/dashboards/executive/${executiveId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
```

#### Fetch Team Dashboard

```javascript
export const getTeamDashboard = async (teamId) => {
  try {
    const response = await api.get(`/api/v1/dashboards/team/${teamId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
```

#### Fetch Campaign Dashboard

```javascript
export const getCampaignDashboard = async () => {
  try {
    const response = await api.get('/api/v1/dashboards/campaign');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
```

---

### React Hook Example (with TanStack Query)

```javascript
import { useQuery } from '@tanstack/react-query';
import api from './api';

export const useExecutiveDashboard = (executiveId) => {
  return useQuery({
    queryKey: ['executive-dashboard', executiveId],
    queryFn: async () => {
      const { data } = await api.get(`/api/v1/dashboards/executive/${executiveId}`);
      return data;
    },
    enabled: !!executiveId,
    refetchInterval: 60000 // Refetch every 60 seconds
  });
};

export const useTeamDashboard = (teamId) => {
  return useQuery({
    queryKey: ['team-dashboard', teamId],
    queryFn: async () => {
      const { data } = await api.get(`/api/v1/dashboards/team/${teamId}`);
      return data;
    },
    enabled: !!teamId,
    refetchInterval: 60000
  });
};

export const useCampaignDashboard = () => {
  return useQuery({
    queryKey: ['campaign-dashboard'],
    queryFn: async () => {
      const { data } = await api.get('/api/v1/dashboards/campaign');
      return data;
    },
    refetchInterval: 60000
  });
};
```

---

## Environment Variables

Create a `.env` file in your frontend project:

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_API_VERSION=v1
```

Or for Create React App:

```env
REACT_APP_API_BASE_URL=http://localhost:8000
REACT_APP_API_VERSION=v1
```

---

## Security Best Practices

1. **Token Storage:**
   - Store access tokens in memory or sessionStorage (cleared on tab close)
   - Store refresh tokens in localStorage for persistence
   - Never store tokens in cookies without proper security flags

2. **HTTPS in Production:**
   - Always use HTTPS in production environments
   - Update `VITE_API_BASE_URL` to use `https://`

3. **Token Expiry Handling:**
   - Access tokens expire in 30 minutes
   - Implement automatic refresh on 401 errors
   - Redirect to login if refresh token is expired

4. **Logout on Refresh Failure:**
   - If token refresh fails, clear all tokens and redirect to login
   - This prevents infinite loops of failed refresh attempts

5. **CORS:**
   - Ensure your frontend URL is added to `CORS_ORIGINS` in backend `.env`

---

## Test Credentials

For local development and testing:

| Role      | Email                     | Password   |
|-----------|---------------------------|------------|
| Admin     | admin@campaign.com        | admin123   |
| Executive | executive@campaign.com    | exec123    |

---

## Interactive API Documentation

The backend provides interactive Swagger documentation:

**URL:** http://localhost:8000/docs

Use this for:
- Testing endpoints manually
- Viewing request/response schemas
- Understanding authentication flow

---

## Common Error Codes

| Code | Description | Action |
|------|-------------|--------|
| 200  | Success | Process response data |
| 400  | Bad Request | Check request payload/parameters |
| 401  | Unauthorized | Refresh token or redirect to login |
| 403  | Forbidden | User lacks required permissions |
| 404  | Not Found | Resource doesn't exist or tenant isolation |
| 500  | Server Error | Log error and show user-friendly message |

---

## Multi-Tenant Isolation

**Important:** Users can only access data from their assigned tenant (campaign).

- Cross-tenant requests will return `404 Not Found`
- Tenant ID is automatically determined from the authenticated user
- No need to pass tenant ID in requests

---

## RBAC (Role-Based Access Control)

Dashboard endpoints require the `dashboard:view` permission.

**Default Roles:**
- **Admin**: All permissions
- **Manager**: Dashboard view, team management
- **Executive**: Dashboard view (own data only)
- **Viewer**: Read-only dashboard access

If a user lacks permissions, the API returns `403 Forbidden`.

---

## Support

For backend issues or API questions:
1. Check the [README.md](../README.md) for setup instructions
2. Review [how-to-run.md](how-to-run.md) for local setup
3. Consult interactive docs at `/docs` endpoint
4. Check backend logs: `docker-compose logs -f api`

---

## Version

**API Version:** 1.0.0  
**Last Updated:** 2026-02-11
