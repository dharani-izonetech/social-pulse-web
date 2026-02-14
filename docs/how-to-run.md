# How to Run the Frontend

Step-by-step guide to get the Campaign Social Activity Tracker frontend running locally.

## Prerequisites

Before you begin, ensure you have:

- **Node.js** version 18 or higher ([Download here](https://nodejs.org/))
- **npm** (comes with Node.js)
- **Backend API** running at `http://localhost:8000` (see backend documentation)

Check your Node.js version:
```bash
node --version
# Should output: v18.x.x or higher
```

---

## Step 1: Navigate to Project Directory

```bash
cd c:\personal\izone\izone-social-pulse-web
```

---

## Step 2: Install Dependencies

Install all required packages:

```bash
npm install
```

This will install:
- React, React Router, TypeScript
- Material-UI components
- Axios for API calls
- Recharts for visualizations
- Vitest for testing
- And all other dependencies

**Expected output**: You should see a progress bar and successful installation message.

---

## Step 3: Configure Environment Variables

The `.env` file is already created with default settings:

```env
VITE_API_BASE_URL=http://localhost:8000
```

**If your backend runs on a different URL**, edit the `.env` file:

```bash
# For a different port
VITE_API_BASE_URL=http://localhost:5000

# For production
VITE_API_BASE_URL=https://api.yourdomain.com
```

---

## Step 4: Start the Backend API

**IMPORTANT**: The frontend requires the backend to be running.

Refer to the backend documentation to start the API server. It should be accessible at `http://localhost:8000`.

Verify the backend is running by visiting:
```
http://localhost:8000/docs
```

You should see the Swagger API documentation.

---

## Step 5: Start the Development Server

Run the frontend development server:

```bash
npm run dev
```

**Expected output**:
```
VITE v5.1.4  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
➜  press h to show help
```

The app will automatically open in your default browser at **http://localhost:3000**.

---

## Step 6: Login to the Application

Use one of the test credentials:

### Admin Account
- **Email**: `admin@campaign.com`
- **Password**: `admin123`
- **Access**: All dashboards and features

### Executive Account
- **Email**: `executive@campaign.com`
- **Password**: `exec123`
- **Access**: Executive dashboard only

---

## Step 7: Navigate the Dashboards

Once logged in, you'll see:

1. **Executive Dashboard** (default page)
   - View KPI metrics for today and last 7 days
   - See target achievement indicators
   - Charts showing performance trends

2. **Team Dashboard**
   - Leaderboard of executives
   - Under-target executives list

3. **Campaign Dashboard**
   - Campaign-wide overview
   - Performance pie chart

Use the sidebar navigation to switch between dashboards.

---

## Troubleshooting

### Port Already in Use

If port 3000 is already taken:

```bash
# Vite will automatically use the next available port (3001, 3002, etc.)
# Or specify a custom port:
npm run dev -- --port 3001
```

### CORS Errors

If you see CORS errors in the browser console:

1. Check that backend is running
2. Verify backend `.env` includes:
   ```
   CORS_ORIGINS=http://localhost:3000
   ```
3. Restart the backend after making changes

### Cannot Connect to Backend

If you see "Network Error" or API connection failures:

1. Verify backend is running:
   ```bash
   curl http://localhost:8000/health
   ```

2. Check the API base URL in `.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:8000
   ```

3. Restart the frontend after changing `.env`:
   ```bash
   # Stop dev server (Ctrl+C)
   npm run dev
   ```

### Dependencies Installation Issues

If `npm install` fails:

1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```

2. Delete `node_modules` and `package-lock.json`:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. Try using a different Node.js version with [nvm](https://github.com/nvm-sh/nvm)

---

## Running Tests

Run the test suite:

```bash
npm test
```

**Interactive test UI**:
```bash
npm run test:ui
```

**Coverage report**:
```bash
npm run test:coverage
```

---

## Building for Production

Create a production build:

```bash
npm run build
```

This creates optimized files in the `dist/` directory.

**Preview the production build**:
```bash
npm run preview
```

---

## Development Workflow

### Making Code Changes

1. Edit files in the `src/` directory
2. Changes will automatically reload in the browser (Hot Module Replacement)
3. Check browser console for any errors

### Recommended VS Code Extensions

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript Vue Plugin (Volar)** - Better TypeScript support

### Code Style

The project uses:
- **TypeScript** strict mode
- **ESLint** for code quality
- **Prettier** for formatting (configure in your editor)

---

## Quick Reference

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm test` | Run tests |
| `npm run test:ui` | Interactive test UI |
| `npm run test:coverage` | Test coverage report |

---

## Next Steps

- **Customize**: Edit `src/theme.ts` to change colors and styling
- **Add Features**: Follow the component patterns in `src/components/`
- **Tests**: Add tests in `*.test.tsx` files next to components
- **Deploy**: See README.md for deployment options

---

## Getting Help

1. **API Issues**: Check [frontend-api-guide.md](frontend-api-guide.md)
2. **Code Examples**: Look at existing components in `src/pages/`
3. **Testing Help**: See example tests in `*.test.tsx` files
4. **Build Errors**: Check Node.js version and clear cache

---

**Last Updated**: 2026-02-11
