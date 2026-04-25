# Googly Academy
### *Learn Anything. Through the Lens of Cricket.*

> **Agentic Premier League · 2nd Innings Challenge**

---

## What is Googly Academy?

**Googly Academy** is an AI-powered adaptive learning platform that teaches you **any topic** using **IPL and cricket analogies**. Enter a concept you want to master — Machine Learning, Stock Market Investing, Quantum Physics, anything — and a multi-agent AI system maps it onto a cricket innings.

You start at the **Powerplay** (fundamentals), battle through the **Middle Overs** (intermediate concepts), and dominate the **Death Overs** (advanced mastery). At every checkpoint, an AI coach bowls you a **Googly** (a tricky quiz). Hit a Six to advance; get stumped and head to the **Nets** for a remedial session.

---

## Demo Flow

```
User: "Teach me Machine Learning"
         │
         ▼
┌─────────────────────────────────────┐
│  🏏 STRATEGY BOARD (Cricket Pitch)  │
│                                     │
│  POWERPLAY ──────────────────────   │
│  [What is ML?] → [Training Data]    │
│       → [Supervised Learning]       │
│                                     │
│  MIDDLE OVERS ───────────────────   │
│  [Neural Networks] → [Overfitting]  │
│       → [Model Evaluation]          │
│                                     │
│  DEATH OVERS ────────────────────   │
│  [Deep Learning] → [Transformers]   │
│       → [Deploy to Production]      │
└─────────────────────────────────────┘
         │
         ▼ Click a node
┌─────────────────────────────────────┐
│  🎙️ COACH PANEL                     │
│                                     │
│  "Supervised Learning is like       │
│  Rohit Sharma reading a bowler's    │
│  action to predict a delivery.      │
│  You show the model 1000 examples   │
│  (past balls faced) and it learns   │
│  to predict the right shot."        │
│                                     │
│       [ Face the Googly! ]          │
└─────────────────────────────────────┘
         │
         ▼ Quiz time
┌─────────────────────────────────────┐
│  🏏 GOOGLY BOWL!                    │
│                                     │
│  "Which best describes supervised   │
│   learning in cricket terms?"       │
│                                     │
│  A) Practicing without a coach      │
│  B) Using past match data to        │
│     predict shot selection  ✓       │
│  C) Random ball placement           │
│  D) Changing fields mid-over        │
│                                     │
│  ✅ SIX! Next concept unlocked!     │
└─────────────────────────────────────┘
```

---

## Features

| Feature | Description |
|---------|-------------|
| **AI Concept Mapping** | Gemini 2.5 Flash generates a full learning graph for any topic |
| **IPL Analogy Engine** | Every concept explained through real IPL players, teams, and scenarios |
| **Dynamic Quizzes** | Cricket-framed MCQs generated fresh for each concept |
| **Adaptive Routing** | Wrong answer? Coach sends you to Net Practice with a simpler analogy |
| **Interactive Strategy Board** | Drag-pan-zoom node graph that looks like a cricket coach's whiteboard |
| **Phase Progression** | Powerplay → Middle Overs → Death Overs tracks your mastery journey |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **AI Model** | Google Gemini 2.5 Flash |
| **Backend** | FastAPI (Python 3.11+) |
| **Frontend** | React 18 + Vite |
| **Graph UI** | React Flow (`@xyflow/react`) |
| **Styling** | Tailwind CSS |
| **AI SDK** | `google-generativeai` (Python) |

---

## Project Structure

```
challenge-2/
├── backend/                  # FastAPI + Gemini agents
│   ├── main.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── agents/
│   │   ├── base.py           # Shared Gemini client
│   │   ├── concept_agent.py  # Generates learning path graph
│   │   ├── lesson_agent.py   # IPL-analogy lesson content
│   │   ├── quiz_agent.py     # Googly quiz generation
│   │   └── adaptation_agent.py  # Routes: advance or net practice
│   ├── models/
│   │   └── schemas.py        # Pydantic request/response models
│   └── routers/
│       ├── concepts.py       # /generate-map, /get-lesson
│       └── quiz.py           # /generate-quiz, /evaluate-answer
│
└── frontend/                 # React + React Flow UI
    └── src/
        ├── components/
        │   ├── Header/
        │   ├── TopicInput/
        │   ├── StrategyBoard/ # React Flow cricket pitch
        │   ├── CoachPanel/    # Lesson display
        │   └── QuizModal/     # Googly quiz + result cards
        ├── hooks/
        │   └── useConceptMap.js
        └── api/
            └── client.js
```

---

## Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- Google AI API key ([get one here](https://aistudio.google.com/app/apikey))

### 1. Clone & setup environment

```bash
git clone <repo-url>
cd challenge-2
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt

# Configure your API key
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
```

### 3. Run Backend

```bash
# From backend/ directory (with venv active)
uvicorn main:app --reload --port 8000
```

API docs available at: `http://localhost:8000/docs`

### 4. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App available at: `http://localhost:5173`

---

## Environment Variables

Create `backend/.env` from `backend/.env.example`:

```env
GEMINI_API_KEY=your_google_ai_api_key_here
GEMINI_MODEL=gemini-2.5-flash
CORS_ORIGINS=http://localhost:5173
```

---

## API Reference

### `POST /api/generate-map`
Generate the full IPL-themed learning path for a topic.

**Request:**
```json
{
  "topic": "Machine Learning",
  "user_level": "beginner"
}
```

**Response:** Full node-edge graph with IPL phase labels.

---

### `POST /api/get-lesson`
Get an IPL-analogy-rich lesson for a specific concept node.

**Request:**
```json
{
  "node_id": "node-1",
  "concept": "Supervised Learning",
  "topic": "Machine Learning",
  "phase": "powerplay",
  "user_level": "beginner"
}
```

---

### `POST /api/generate-quiz`
Generate a cricket-themed Googly quiz for a concept.

**Request:**
```json
{
  "node_id": "node-1",
  "concept": "Supervised Learning",
  "lesson_content": "..."
}
```

---

### `POST /api/evaluate-answer`
Submit a quiz answer and get AI routing decision.

**Request:**
```json
{
  "node_id": "node-1",
  "concept": "Supervised Learning",
  "is_correct": false,
  "attempts": 1,
  "user_answer": "Random ball placement"
}
```

**Response:**
```json
{
  "result": "net_practice",
  "message": "Good attempt, Captain! Let's hit the nets before the next Googly.",
  "net_practice_node": { ... }
}
```

---

## Agent Architecture

```
User Input (topic)
      │
      ▼
ConceptMap Agent ──► Generates 8–12 concept nodes in 3 IPL phases
      │
      ▼ (user clicks node)
Lesson Agent ──────► IPL-analogy lesson (Gemini 2.5 Flash)
      │
      ▼ (user clicks "Face the Googly")
Quiz Agent ────────► Cricket-framed MCQ question
      │
      ▼ (user submits answer)
Adaptation Agent ──► advance | net_practice decision
      │
      ├── advance ──────────────► Unlock next node
      └── net_practice ─────────► Generate remedial lesson node
```

---

## Why This Wins

1. **Deeply on-theme** — The entire UX metaphor is IPL/cricket, not just a skin.
2. **Multi-agent** — 4 distinct agents with different roles (map, teach, quiz, adapt), all coordinated.
3. **Genuinely adaptive** — The AI changes the learning path based on performance, not just gating content.
4. **Analogy-first learning** — Scientifically proven to improve retention, especially for abstract topics.
5. **Universal** — Works for any topic, not just tech — try "Cooking", "Finance", "Quantum Physics".

---

## Team

Built for the **Agentic Premier League — 2nd Innings Challenge** using Google Gemini 2.5 Flash.
