# Campaign Social Activity Tracker - Frontend

A production-ready React frontend for tracking executive social media activity and campaign KPIs with real-time dashboards.

## Features

- ✅ **Authentication**: JWT-based login with automatic token refresh
- ✅ **Executive Dashboard**: Real-time KPI tracking with target achievement indicators
- ✅ **Team Dashboard**: Leaderboard and under-target executive monitoring
- ✅ **Campaign Dashboard**: Campaign-wide overview with performance metrics
- ✅ **Auto-refresh**: Dashboards poll backend every 60 seconds
- ✅ **Responsive Design**: Mobile-friendly with MUI components
- ✅ **TypeScript**: Full type safety throughout the application
- ✅ **Testing**: Comprehensive unit tests with Vitest + React Testing Library

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe code
- **Vite** - Fast build tool and dev server
- **Material-UI (MUI)** - UI component library
- **React Router v6** - Client-side routing
- **Recharts** - Data visualization
- **Axios** - HTTP client with interceptors
- **react-hook-form + zod** - Form validation
- **Vitest** - Unit testing framework

## Prerequisites

- Node.js 18+ and npm
- Backend API running on `http://localhost:8000` (see [backend docs](docs/frontend-api-guide.md))

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` if needed:
   ```env
   VITE_API_BASE_URL=http://localhost:8000
   ```

## Running Locally

### Development Server

Start the development server with hot reload:

```bash
npm run dev
```

The app will open at **http://localhost:3000**

### Production Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Running Tests

Run all tests:

```bash
npm test
```

Run tests with UI:

```bash
npm run test:ui
```

Run tests with coverage:

```bash
npm run test:coverage
```

## Project Structure

```
src/
├── api/              # API client and endpoint functions
│   ├── client.ts     # Axios instance with auth interceptors
│   ├── auth.ts       # Authentication endpoints
│   └── dashboards.ts # Dashboard endpoints
├── components/
│   ├── common/       # Reusable components (KPI cards, loading, etc.)
│   ├── guards/       # Route protection components
│   └── layout/       # App layout and navigation
├── contexts/         # React contexts (Auth)
├── hooks/            # Custom React hooks
│   ├── useAuth.ts
│   └── useDashboardPolling.ts
├── pages/            # Page components
│   ├── auth/         # Login page
│   └── dashboards/   # Executive, Team, Campaign dashboards
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
├── test/             # Test setup and helpers
├── App.tsx           # Main app component with routing
├── main.tsx          # Application entry point
└── theme.ts          # MUI theme configuration
```

## Test Credentials

For local development and testing:

| Role      | Email                  | Password   |
|-----------|------------------------|------------|
| Admin     | admin@campaign.com     | admin123   |
| Executive | executive@campaign.com | exec123    |

## API Integration

The frontend integrates with the backend at `http://localhost:8000/api/v1`.

### Key Features:

- **Auto Token Refresh**: Automatically refreshes access tokens on 401 responses
- **Single-Flight Pattern**: Prevents multiple concurrent refresh requests
- **Error Handling**:  Centralized error handling with user-friendly messages
- **Polling**: Dashboards auto-refresh every 60 seconds

See [docs/frontend-api-guide.md](docs/frontend-api-guide.md) for complete API documentation.

## Environment Variables

| Variable            | Description                    | Default                  |
|---------------------|--------------------------------|--------------------------|
| VITE_API_BASE_URL   | Backend API base URL           | http://localhost:8000    |

## Dashboards Overview

### Executive Dashboard
- Today's KPI metrics (posts, shares, retweets, likes, etc.)
- 7-day performance chart
- Target achievement indicators
- Last sync timestamp
- Executive selector dropdown

### Team Dashboard
- Team leaderboard by total posts and engagement
- Under-target executives list with gap analysis
- Team selector dropdown
- Sortable tables

### Campaign Dashboard
- Campaign-wide totals and averages
- Executive performance pie chart (on-target vs under-target)
- Summary statistics

## Tests

The project includes comprehensive tests:

- **LoginPage.test.tsx**: Form validation, API calls, error handling
- **ProtectedRoute.test.tsx**: Authentication guards and redirects
- **ExecutiveDashboard.test.tsx**: Dashboard rendering, loading, errors
- **client.test.ts**: API client interceptors and error handling

Run tests before committing changes.

## Build Output

Build artifacts are generated in the `dist/` directory:

```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── ...
```

## Deployment

### Docker (Optional)

You can containerize the app using the provided Dockerfile:

```bash
docker build -t social-pulse-frontend .
docker run -p 3000:80 -e VITE_API_BASE_URL=https://api.example.com social-pulse-frontend
```

### Static Hosting

The built app can be deployed to any static hosting service:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag `dist/` folder or connect GitHub repo
- **AWS S3 + CloudFront**: Upload `dist/` contents
- **Nginx**: Serve `dist/` folder with proper SPA config

### Nginx Configuration Example

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## Development Tips

1. **Hot Reload**: Vite provides instant HMR during development
2. **Type Checking**: Run `tsc --noEmit` to check types without building
3. **Linting**: Use ESLint for code quality (configured in package.json)
4. **API Mocking**: Use MSW (Mock Service Worker) for offline development

## Troubleshooting

### CORS Errors
Ensure the backend's `CORS_ORIGINS` includes `http://localhost:3000`. Check backend `.env` file.

### Token Refresh Loop
If you see infinite refresh loops, clear browser storage:
```javascript
sessionStorage.clear();
localStorage.clear();
```

### Build Failures
Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Future Enhancements

The following features are planned once backend endpoints are available:

- **Social Account Connection**: OAuth flow for X/Facebook/Instagram
- **KPI Targets Management**: Bulk editing and CSV import/export
- **Alerts System**: Alert rules and notification settings
- **Advanced Filtering**: Date range selection, platform filters
- **Export Features**: PDF reports, Excel exports

## License

Proprietary - All rights reserved

## Support

For issues or questions:
1. Check [frontend-api-guide.md](docs/frontend-api-guide.md) for API integration help
2. Review test files for usage examples
3. Check browser console for error details
4. Verify backend is running and accessible

---

**Version**: 1.0.0  
**Last Updated**: 2026-02-11
