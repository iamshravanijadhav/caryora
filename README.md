# Caryora

> **Your universe. Your possibilities.**

Caryora is an astronomy-inspired, AI-powered career development platform built for university students and early-career learners. It helps learners move from uncertainty to direction through personalized career discovery, transparent skill gap analysis, weekly learning roadmaps, and progress tracking.

---

## Live Demo

- **Demo URL:** `[Live Demo Link — Coming Soon]` *(Run locally using the setup steps below.)*

---

## What Caryora Does

Caryora takes a student's academic background, existing technical skills, areas of interest, experience level, weekly study capacity, and target timeline, and turns them into:

1. **Top 3 Tailored Technology Career Matches** — with clear match reasoning and required skill breakdowns.
2. **Personalized Skill Gap Analysis** — comparing what the student already knows against what their chosen role requires.
3. **Structured Weekly Learning Roadmap** — broken down into weekly milestones, actionable tasks, time estimates, and curated learning resources.
4. **Live Progress Tracker** — updating completion percentages, milestones finished, and skills developed as tasks are checked off.

---

## The Problem It Solves

Students entering technology often feel overwhelmed by scattered roadmaps, generic advice, and complex dashboards that do not reflect their actual starting point or weekly schedule. Caryora solves this with a calm, focused educational workspace that personalizes recommendations to each learner's real background and time horizon.

---

## Main Features

- **Editorial Space-Themed UI with Dark & Light Modes**: Deep-space midnight palette (`#17152B`) and warm parchment light palette (`#F5F0E8`) with persistent theme switching in `localStorage`.
- **Guided Student Onboarding**: Captures education, specialisation, academic year, multi-select/custom technical skills, interests, experience level, hours per week, and timeline—plus a one-click **Try Demo Profile** option.
- **Career Discovery (`Explore your possibilities.`)**: Recommends 3 well-matched technology careers initially (and lets learners browse all 7 core roles: AI/ML Engineer, Software Engineer, Full Stack Developer, Data Scientist, Data Analyst, Cybersecurity Engineer, and Cloud Engineer).
- **Skill Gap Analysis (`Your current skills and your next destination.`)**: Categorizes *Skills you already have*, *Skills you need to improve*, and *Skills you should learn next*, paired with a readiness bar and explanation of why those missing skills matter.
- **Personalized Weekly Roadmap (`Your journey, one milestone at a time.`)**: Interactive task checkboxes, milestone status tracking, and vetted external learning resources.
- **Progress Tracker (`Your journey so far.`)**: Tracks overall completion percentage, completed milestones, pending tasks, and developed skills with browser persistence and safe reset confirmation.

---

## Technologies Used

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide React
- **Backend:** Node.js, Express, CORS, dotenv
- **AI Integration:** Google Gemini API (`gemini-2.5-flash` via REST API) + deterministic rule-based fallback engine
- **Persistence:** Browser `localStorage` for student profile, career selection, roadmap, task progress, and theme preference

---

## How the AI Integration Works (Gemini)

Caryora uses a **backend-only AI proxy** ([`server/index.js`](server/index.js) and [`server/aiService.js`](server/aiService.js)) so API secrets are never exposed in frontend code:

1. The React frontend sends the student's profile or selected career to `/api/discover`, `/api/skill-gap`, or `/api/roadmap`.
2. When `GEMINI_API_KEY` is configured in `.env`, the Express server calls the Google Gemini API requesting structured JSON (`responseMimeType: "application/json"`).
3. Responses are strictly validated and sanitized before reaching the UI.
4. If no API key is configured—or if an API call fails—Caryora automatically switches to its deterministic rule-based engine ([`server/careerCatalog.js`](server/careerCatalog.js)) and transparently labels the results in the UI with a **`Rule-Based Fallback`** badge instead of presenting hardcoded data as AI output.

---

## Installation & Setup

### Prerequisites
- **Node.js** v20 or higher (includes `npm`)
- Optional: A free Google Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

### 1. Clone the repository
```bash
git clone https://github.com/iamshravanijadhav/caryora.git
cd caryora
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure the Gemini API key with `.env`
Create a `.env` file in the project root by copying `.env.example`:

```bash
# macOS / Linux
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Edit `.env` and add your Gemini API key:
```env
PORT=3001
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```
> **Note:** `.env` is listed in `.gitignore` and must never be committed. Leave `GEMINI_API_KEY` blank if you want to run Caryora in transparent rule-based fallback mode.

### 4. Run the project locally
Start both the Express backend (`http://localhost:3001`) and the Vite frontend (`http://localhost:5173`) together:

```bash
npm run dev
```

Then open **`http://localhost:5173`** in your browser.

#### Other Useful Scripts
- `npm run dev:server` — Start only the Express API server
- `npm run dev:client` — Start only the Vite development server
- `npm run build` — Type-check with TypeScript and create a production build in `dist/`
- `npm start` — Run the Express server (serves `dist/` if built)

---

## Screenshots

| Home (Dark Mode) | Onboarding & Discovery |
| --- | --- |
| `[Screenshot Placeholder — Home Hero & Planet Illustration]` | `[Screenshot Placeholder — Student Onboarding & Career Cards]` |

| Skill Gap & Roadmap | Progress Tracker (Light Mode) |
| --- | --- |
| `[Screenshot Placeholder — Skill Gap & Weekly Milestones]` | `[Screenshot Placeholder — Progress Tracker in Light Theme]` |
