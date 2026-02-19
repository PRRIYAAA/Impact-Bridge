# Deployment Guide

This guide explains how to deploy the **Impact Bridge** web application to popular hosting platforms like Vercel and Netlify.

## Prerequisites

1.  **Git Repository**: Your project should be pushed to a Git provider (GitHub, GitLab, or Bitbucket).
2.  **Account**: You need an account on Vercel or Netlify.

## configuration Files (Already Created)

We have already added the necessary configuration files to your project root to handle client-side routing (SPA):

*   `vercel.json`: Configuration for Vercel.
*   `netlify.toml`: Configuration for Netlify.

## Option 1: Deploying to Vercel (Recommended)

1.  **Log in to Vercel**: Go to [vercel.com](https://vercel.com) and log in.
2.  **Add New Project**: diverse Click "Add New..." -> "Project".
3.  **Import Git Repository**: extensive Select your **Impact-Bridge** repository and click "Import".
4.  **Configure Project**:
    *   **Framework Preset**: Select "Vite".
    *   **Root Directory**: Leave as `./` (default).
    *   **Build Command**: `npm run build` (default).
    *   **Output Directory**: `dist` (default).
    *   **Install Command**: `npm install` (default).
5.  **Environment Variables**: If you have any environment variables (e.g., API keys), add them here clearly.
6.  **Deploy**: Click "Deploy".
7.  **Done!**: Vercel will build and deploy your site. You will get a unique URL (e.g., `impact-bridge.vercel.app`).

## Option 2: Deploying to Netlify

1.  **Log in to Netlify**: Go to [netlify.com](https://netlify.com) and log in.
2.  **Add New Site**: Click "Add new site" -> "Import an existing project".
3.  **Connect to Git**: Select your Git provider (GitHub, GitLab, etc.).
4.  **Pick Repository**: Select your **Impact-Bridge** repository.
5.  **Build Settings**:
    *   **Base directory**: Leave empty (default).
    *   **Build command**: `npm run build`
    *   **Publish directory**: `dist`
6.  **Deploy Site**: Click "Deploy site".
7.  **Done!**: Netlify will deploy your site. You can customize the domain later.

## Testing Your Deployment

After deployment, visit your live URL and verify:
1.  **Navigation**: Click around the app (Login, Dashboard, Pages) to ensure links work.
2.  **Refresh**: Go to a sub-page (e.g., `/institution/login`) and refresh the browser. If it loads correctly without a 404 error, the routing configuration is working.
