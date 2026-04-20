# MindTrack

MindTrack is a mental wellness and habit intelligence app built with React + Vite. It helps users log mood, track habits, write reflections, and uncover simple correlations such as lower mood on low-sleep days.

## Problem

Most habit trackers only record streaks. They do not explain:

- why habits fail
- which emotional triggers appear on difficult days
- how sleep, stress, and routines affect mood over time

MindTrack solves that by combining tracking with interpretation.

## Features

- Daily mood logging with mood, energy, stress, sleep, notes, and trigger tags
- Habit tracker with create, update, delete, and daily completion states
- Reflection journal for contextual notes beyond raw numbers
- Pattern insights computed from local data using simple correlation logic
- Weekly report summary with highlights and next actions
- Loading, empty, and error states for a cleaner demo experience

## Tech Stack

- React 19
- Vite
- React Router
- Tailwind CSS
- Recharts
- Local storage persistence through a service layer

## Architecture

The project uses the requested folder structure:

```text
src/
├── components/
├── context/
├── hooks/
├── pages/
├── services/
├── utils/
├── App.jsx
└── main.jsx
```

### Key design choices

- `services/storageService.js`
  Keeps persistence logic isolated, so Firebase or Supabase can replace local storage later without rewriting the UI.
- `context/AppContext.jsx`
  Shares user, habits, and logs across the app.
- `hooks/useMindtrackData.js`
  Uses `useEffect` to fetch stored data and exposes all app actions.
- `utils/insights.js`
  Uses memoized computations to generate derived intelligence instead of just showing CRUD data.
- Route-based pages
  Separate dashboard, insights, and journal experiences for cleaner navigation and better demo flow.

## React Concepts Used

- `useEffect`
  Fetches persisted logs and habits on load.
- `useMemo`
  Computes dashboard metrics, insights, and weekly reports efficiently.
- `useRef`
  Focuses the habit form input when creating or editing habits.
- Context API
  Shares user and habit state through the app.

## How To Run

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Future Backend Upgrade

This version is local-first for easy scoring and demos. To move to Firebase or Supabase:

- replace `storageService.js` read/write methods with backend API calls
- keep page and component logic unchanged
- add authentication in context if multi-user support is needed

## Demo Talking Points

- This is not only a tracker; it interprets relationships between emotional and behavioral data.
- The app uses a clean separation between storage, state management, and insight computation.
- Memoized insights reduce unnecessary recalculation and make the intelligence layer scalable.
- The UI includes empty/loading/error states, which many student projects skip.
