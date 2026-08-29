# CivicLens AI

## Problem
Citizens often encounter visible civic issues like potholes, broken streetlights, or uncollected garbage, but reporting them is tedious. Knowing the exact category, severity, and the correct authority to contact requires effort, leading to underreporting.

## Solution
CivicLens AI is a modern civic issue reporting assistant. A user simply uploads a photograph of a visible problem. The application uses multimodal AI to identify the issue, assess its severity, and generate a formal, actionable complaint ready for submission.

## Features
- **AI Image Analysis:** Automatically identify and categorize issues.
- **Severity Assessment:** Assess the urgency and potential risks.
- **Smart Complaint Generation:** Draft formal, factual complaints instantly.
- **Location-Aware Reports:** Attach precise coordinates.
- **Dashboard & Gamification:** Track reports and earn Civic XP.

## How Gemini Is Used
The application leverages Google's Gemini multimodal AI (`gemini-2.5-flash`). The image is sent securely via a serverless endpoint to Gemini, which analyzes the visual evidence and returns structured JSON containing the issue type, category, severity, and risk. A second Gemini call takes this structured data to generate a formal complaint draft.

## Architecture
The application follows a secure client-serverless architecture:
`React Frontend (Vite) -> Serverless API Endpoint -> Gemini API`
This ensures the `GEMINI_API_KEY` is never exposed to the client-side code.

## Tech Stack
- Frontend: React, Vite, Tailwind CSS, Lucide React
- API: Serverless Functions / Express (local)
- AI: Google Gen AI SDK
- Storage: Browser `localStorage`

## Security
- API keys are strictly kept server-side.
- No `VITE_` prefixed environment variables are used for secrets.
- Input validation on both client and server sides.

## Privacy
- No user authentication required.
- Location data is entirely optional.
- All reports and data are stored locally on the user's device.

## Responsible AI
CivicLens provides AI-assisted analysis, not official government verification. The application operates strictly as an assistant. Users should review AI-generated information before submitting a complaint to real authorities.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment:
   Copy `.env.example` to `.env.local` and add your real API key.
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local`: `GEMINI_API_KEY=your_actual_key`

3. Run locally:
   ```bash
   npm run dev
   ```
   This will start both the frontend and the local API server concurrently.

## Environment Variables
- `GEMINI_API_KEY`: Your Google Gemini API key (Server-side only)

## Running Locally
Run `npm run dev` and navigate to `http://localhost:5173`.

## Deployment
The application is ready to be deployed to platforms like Vercel. Vercel will automatically detect the `api/` directory and deploy the serverless functions.
Be sure to configure the `GEMINI_API_KEY` in your deployment platform's environment variables.

## Future Improvements
- Cloud synchronization for reports.
- Direct integrations with municipal complaint APIs.
- Community voting on reported issues.
