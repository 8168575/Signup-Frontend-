# Signup Frontend

A React + Vite frontend for the authentication project. It talks to the deployed Render backend and is ready to deploy on Vercel.

## Features

- Signup and login pages
- JWT-based session flow
- Protected dashboard route
- Logout handling
- Responsive UI with Tailwind CSS and Framer Motion

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Router
- Framer Motion

## Backend URL

Default API base URL:

`https://signup-backend-2.onrender.com`

You can override it using `VITE_API_URL`.

## Local Development

1. Run `npm install`
2. Run `npm start`
3. Open the Vite local URL in your browser

## Environment Variable

```env
VITE_API_URL=https://signup-backend-2.onrender.com
```

## Vercel Deployment

1. Import the repository into Vercel
2. Set the root directory to `login-signup-frontend-main`
3. Set the build command to `npm run build`
4. Set the output directory to `dist`
5. Add `VITE_API_URL=https://signup-backend-2.onrender.com` in Vercel environment variables

## Project Structure

- `src/pages` contains the auth screens
- `src/components` contains reusable UI components
- `src/lib/api.js` contains the API base URL configuration
- `vercel.json` contains Vercel build settings
