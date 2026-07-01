# Vercel Deployment

This frontend is designed to run on Vercel and use the Render backend through an environment variable.

## Local Development

1. Copy `.env.example` to `.env`.
2. Set `VITE_API_URL` to your local backend if needed.
3. Run `npm install`.
4. Run `npm start`.

## Vercel Settings

1. Set the root directory to `login-signup-frontend-main/login-signup-frontend-main`.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Add this environment variable:
   - `VITE_API_URL=https://signup-backend-2.onrender.com`

The app uses `VITE_API_URL` in `src/lib/api.js`, so switching between local and deployed environments only requires changing the env var.
