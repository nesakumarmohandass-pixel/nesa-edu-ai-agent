# 🏫 NESA EDU AI AGENT

> India's First Self-Learning AI Teaching Partner — 30 AI Engines × 33 Subjects × 12 Classes × All Indian Boards

Built for the **All Things Agentic Hackathon 2026** | Track: The Collaborative Partner

## 🌟 What is NESA?

NESA EDU AI Agent is an autonomous, adaptive AI teaching partner that helps Indian teachers and students with:

- **30 Specialized AI Engines** — From 5E lesson plans to Socratic tutoring
- **Self-Learning AI** — Learns from your corrections, adapts to your teaching style, gets smarter over time
- **NEP 2020 & NCF 2023 Aligned** — Panchpadi pedagogy, Bloom's taxonomy, competency-based education
- **All Indian Boards** — CBSE, ICSE/ISC, all 28+ state boards
- **Modern Inclusive Terminology** — "Emerging Learner" not "slow learner", "Divyangjan" not "CWSN"

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **AI Model** | Gemini 3.5 Flash & Pro (Google Vertex AI) |
| **Agent Framework** | Google ADK |
| **Backend** | Python + FastAPI + SSE Streaming |
| **Database** | Cloud Firestore |
| **Auth** | Firebase Authentication |
| **Frontend** | Next.js 14 (Static Export) |
| **Hosting** | Firebase Hosting (CDN) |
| **Compute** | Google Cloud Run |

## 🚀 Quick Start (Local Development)

### Prerequisites
- Python 3.11+
- Node.js 20+
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

### 1. Backend Setup
```bash
cd backend
python -m venv .venv

# Windows:
.venv\Scripts\activate

# Mac/Linux:
source .venv/bin/activate

pip install -r requirements.txt

# Edit .env file with your Gemini API key
# GEMINI_API_KEY=your-actual-key-here

uvicorn app.main:app --reload --port 8000
```

### 2. Frontend Setup (new terminal)
```bash
cd frontend
npm install
npm run dev
```

### 3. Open the App
Visit **http://localhost:3000** in your browser!

## 📸 Demo

1. Select an engine (e.g., "5E Lesson Plan")
2. Choose your board, class, subject, and chapter
3. Type your request (e.g., "Create a lesson plan for Friction")
4. Watch the AI generate content in real-time!

## 🧠 Self-Learning Features

- **Reflexion Memory**: When you correct the agent, it remembers and improves
- **Adaptive Profiles**: Learns your teaching style across sessions
- **Community Intelligence**: Gets smarter from all teachers' interactions

## 📋 30 AI Engines

| # | Engine | Description |
|---|--------|-------------|
| 1 | 5E Lesson Plan | Complete lesson with Bloom's & Panchpadi alignment |
| 2 | Unit/Weekly Plan | Period-by-period chapter pacing |
| 3 | Annual Curriculum Map | Full year planning |
| 4 | Story Hook | Engaging Indian-context narrative hooks |
| 5 | Slide Deck Outline | Presentation structure |
| 6 | Professional PPT | Full slide content & design |
| 7 | Concept Map | Visual concept relationships |
| 8 | Interactive Canvas App | Self-contained HTML5 learning app |
| 9 | NotebookLM Studio | Podcast & study guide prompts |
| 10 | AI Image Pack | Educational image generation prompts |
| 11 | Infographic Studio | Visual data summaries |
| 12 | 3D Simulation | Three.js interactive models |
| 13 | Video Pack | Storyboards for AI video generators |
| 14 | Games & Activities | Classroom games & puzzles |
| 15 | PBL Projects | Hands-on experiential projects |
| 16 | Lab Guide | Experiment procedures |
| 17 | Worksheets (3 Tiers) | Differentiated printable worksheets |
| 18 | HOTS Question Bank | 20+ questions across Bloom's levels |
| 19 | Test Paper | Board-pattern formal assessments |
| 20 | Revision One-Pager | Quick-revision cheat sheets |
| 21 | Exam Strategy | Board exam analysis & tips |
| 22 | Holistic Progress Card | NEP 2020 360° assessment |
| 23 | Emerging Learner Support | Scaffolded micro-step instruction |
| 24 | Accelerated Enrichment | Extension challenges |
| 25 | Divyangjan Support | UDL inclusive adaptations |
| 26 | FLN Activities | NIPUN Bharat play-based learning |
| 27 | Parent Connect | Home reinforcement communication |
| 28 | PTM Prep | Parent-teacher meeting templates |
| 29 | Socratic Tutor | Interactive guided tutoring |
| 30 | Smart Study Planner | Personalized revision schedules |

## 🏗️ Architecture

```
Frontend (Next.js) → Firebase Hosting (CDN)
     ↓ API calls (Bearer Token + SSE)
Backend (FastAPI) → Cloud Run
     ↓ Agent routing
ADK Multi-Agent System (30 engines)
     ↓ Content generation
Gemini 3.5 Flash (Vertex AI)
     ↓ Data persistence
Cloud Firestore (Users, Sessions, Reflections, Mastery)
```

## 🇮🇳 Indian Education Alignment

- **NEP 2020**: 5+3+3+4 stage-aware, competency-based, multidisciplinary
- **NCF 2023**: Panchpadi pedagogy (Adhiti→Bodh→Abhyas→Prayog→Prasar)
- **NIPUN Bharat**: FLN activities for Grades 1-3
- **PARAKH**: Holistic Progress Card assessment
- **Inclusive**: Divyangjan adaptations per RPwD Act 2016

## 📜 License

MIT License — Built by Nesakumar for the All Things Agentic Hackathon 2026
