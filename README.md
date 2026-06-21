# EcoTrack AI

EcoTrack AI is an intelligent sustainability platform that educates users about carbon emissions, calculates individual carbon footprints, tracks daily activities, provides personalized AI recommendations, and encourages sustainable habits through gamification.

## Architecture
- **Frontend**: React, TypeScript, Tailwind CSS, Vite
- **Backend**: Node.js, Express, SQLite
- **Deployment**: Google Cloud Run (Docker)

## Getting Started Locally

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Copy `.env.example` to `.env` in the root (or `backend/.env`) and add your Gemini API key if available.
   ```bash
   cp .env.example .env
   ```

3. **Run Development Servers**
   To run both backend and frontend for development (requires two terminals):
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```

## Docker Deployment

You can run the full stack locally via Docker:
```bash
docker-compose up --build
```

## Deploying to Google Cloud Run

This application is configured to be deployed as a single container.

1. **Submit Build:**
   ```bash
   gcloud builds submit --tag gcr.io/PROJECT_ID/ecotrack-ai
   ```

2. **Deploy to Cloud Run:**
   ```bash
   gcloud run deploy ecotrack-ai \
     --image gcr.io/PROJECT_ID/ecotrack-ai \
     --platform managed \
     --allow-unauthenticated
   ```

Alternatively, you can trigger a deploy using `cloudbuild.yaml` via Cloud Build triggers.
