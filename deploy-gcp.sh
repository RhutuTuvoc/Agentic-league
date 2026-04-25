#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
#  Googly Academy — GCP Deployment Script
#  Backend  → Cloud Run
#  Frontend → Firebase Hosting
#
#  Prerequisites:
#    gcloud CLI authenticated  (gcloud auth login)
#    firebase CLI installed    (npm i -g firebase-tools)
#    firebase login done       (firebase login)
#
#  Usage:
#    chmod +x deploy-gcp.sh
#    ./deploy-gcp.sh
# ─────────────────────────────────────────────────────────────

set -e

# ── Config — edit these ──────────────────────────────────────
GCP_PROJECT="${GCP_PROJECT:-your-gcp-project-id}"
GCP_REGION="${GCP_REGION:-asia-south1}"
SERVICE_NAME="googly-academy-api"
FIREBASE_PROJECT="${FIREBASE_PROJECT:-googly-academy}"
GEMINI_API_KEY="${GEMINI_API_KEY:?GEMINI_API_KEY env var must be set}"
# ─────────────────────────────────────────────────────────────

echo ""
echo "🏏 Googly Academy — GCP Deploy"
echo "================================"
echo "GCP Project : $GCP_PROJECT"
echo "Region      : $GCP_REGION"
echo "Service     : $SERVICE_NAME"
echo ""

# ── 1. Deploy Backend to Cloud Run ──────────────────────────
echo "▶ Step 1/3 — Deploying backend to Cloud Run..."

gcloud run deploy "$SERVICE_NAME" \
  --source backend/ \
  --project "$GCP_PROJECT" \
  --region "$GCP_REGION" \
  --allow-unauthenticated \
  --set-env-vars "GEMINI_API_KEY=${GEMINI_API_KEY},GEMINI_MODEL=gemini-2.5-flash,CORS_ORIGINS=https://${FIREBASE_PROJECT}.web.app"

BACKEND_URL=$(gcloud run services describe "$SERVICE_NAME" \
  --project "$GCP_PROJECT" \
  --region "$GCP_REGION" \
  --format "value(status.url)")

echo "✅ Backend live at: $BACKEND_URL"
echo ""

# ── 2. Build Frontend ────────────────────────────────────────
echo "▶ Step 2/3 — Building frontend..."

cd frontend
VITE_API_URL="$BACKEND_URL" npm run build
cd ..

echo "✅ Frontend built"
echo ""

# ── 3. Deploy Frontend to Firebase Hosting ──────────────────
echo "▶ Step 3/3 — Deploying frontend to Firebase Hosting..."

cd frontend
firebase use "$FIREBASE_PROJECT"
firebase deploy --only hosting
cd ..

FRONTEND_URL="https://${FIREBASE_PROJECT}.web.app"

echo ""
echo "🎉 Deploy complete!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Frontend (Firebase) : $FRONTEND_URL"
echo "  Backend (Cloud Run) : $BACKEND_URL"
echo "  API docs            : $BACKEND_URL/docs"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
