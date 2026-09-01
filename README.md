# AI Trip Planner

AI Trip Planner is a full-stack travel planning application that helps users generate a practical multi-day itinerary from a start location to a destination. The app uses a React + Vite frontend and an Express backend that calls the Google Gemini API to create structured trip plans.

## Project overview

This project allows a user to:
- enter a starting city/location and destination
- choose the number of trip days
- optionally add a short free-form trip description
- generate an AI-based trip plan
- review a day-by-day itinerary
- add or remove suggested places
- reorder itinerary items with drag-and-drop
- edit item details such as meals, stays, and timings

The generated plan includes:
- suggested places with categories like must-visit, beautiful, and should-visit
- itinerary days with practical sightseeing flow
- lunch, breakfast, and dinner meal suggestions
- hotel/stay options and date-based stay entries
- approximate cost in INR and duration in minutes

## Architecture

The project is split into two main parts:

- `frontend/` - React frontend built with Vite
- `backend/` - Express API server and Gemini integration

### High-level structure

```text
Trip planner/
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── controllers/
│   │   │   └── tripController.js
│   │   ├── data/
│   │   │   └── tripData.js
│   │   ├── routes/
│   │   │   └── tripRoutes.js
│   │   └── services/
│   │       └── llmService.js
│   ├── .env
│   ├── package.json
│   ├── server.js
│   └── test.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── itinerary/
│   │   │   └── trip-setup/
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── pages/
│   │       ├── Itinerary.jsx
│   │       └── TripSetup.jsx
│   ├── .env
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
│
└── README.md
```

### Data flow

```text
User enters from + destination + days + optional trip description
           ↓
Frontend sends POST to /api/trips/generate
           ↓
Backend validates required fields and keeps description compact
           ↓
Backend trims description to a short 2-3 line summary for token efficiency
           ↓
Gemini LLM generates structured JSON itinerary
           ↓
Frontend stores response in sessionStorage
           ↓
Itinerary page renders day-wise trip plan
```

## Tech stack used

### Frontend
- React 19
- Vite
- React Router DOM
- Tailwind CSS
- @dnd-kit/core and @dnd-kit/sortable for drag-and-drop
- Lucide React icons
- ESLint for linting

### Backend
- Node.js
- Express 5
- CORS
- dotenv
- Google GenAI SDK for Gemini integration
- Nodemon for development

### AI layer
- Google Gemini 3.6 Flash via `@google/genai`

## Environment files

### Frontend `.env`
Create `frontend/.env` with:

```env
VITE_API_BASE_URL=http://localhost:5000
```

### Backend `.env`
Create `backend/.env` with:

```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
```

Important:
- `PORT` is the backend server port.
- `GEMINI_API_KEY` is required for the AI itinerary generation.
- Do not commit real API keys to source control.

## How to start the project

### 1) Install dependencies

For the backend:

```bash
cd backend
npm install
```

For the frontend:

```bash
cd frontend
npm install
```

### 2) Start the backend

```bash
cd backend
npm run dev
```

This starts the API server using nodemon.

The backend listens on:

```text
http://localhost:5000
```

API route:

```text
POST http://localhost:5000/api/trips/generate
```

### 3) Start the frontend

```bash
cd frontend
npm run dev
```

The frontend runs with Vite, usually on:

```text
http://localhost:5173
```

### 4) Build the frontend for production

```bash
cd frontend
npm run build
```

### 5) Preview the production build

```bash
cd frontend
npm run preview
```

## API behavior

The backend exposes the `generate` endpoint at:

```http
POST /api/trips/generate
```

Request body:

```json
{
  "from": "Bengaluru",
  "destination": "Goa",
  "days": 3,
  "description": "We want a relaxed beach trip with good food, sunset spots, and a mix of sightseeing and downtime."
}
```

Notes:
- `description` is optional.
- The backend keeps it brief by trimming it down to a short summary before sending it to Gemini, helping control token usage.
- The prompt tells the LLM to follow the description when practical, while still preferring a realistic and logistically sound itinerary.

Response:
- a JSON trip object containing `from`, `destination`, `days`, `suggestedPlaces`, and `itinerary`
- or an `error` object when inputs are invalid or the LLM cannot generate a valid itinerary

## Core application flow

1. User lands on the trip setup page.
2. User enters origin, destination, trip length, and an optional free-form trip description.
3. Frontend validates required input and sends the payload to the backend.
4. Backend accepts the request and shortens the description to a compact version for efficiency.
5. Backend calls Gemini with a travel-planning prompt that incorporates the description as a soft preference.
6. LLM returns a structured itinerary JSON.
7. Frontend stores the plan in `sessionStorage`.
8. User can manipulate the itinerary in the planner page.

## Main pages and components

### Frontend pages
- `TripSetup.jsx` - landing page for trip input, optional trip description, and validation
- `Itinerary.jsx` - itinerary planner dashboard with day selector, suggestion panel, and item actions

### Important component groups
- `components/trip-setup/` - location cards, day selection, optional description textarea, error modal
- `components/itinerary/` - suggestion panel, sortable items, day selector, edit modal, day sidebar

## Notes on implementation

- The backend uses a strict JSON schema to make sure the LLM output matches the expected itinerary format.
- The frontend stores trip data in `sessionStorage` so the itinerary remains accessible when navigating between pages.
- The itinerary page supports editing and reordering of items to make the plan more personalized.
- City and trip-day validation prevents unrealistic or empty trip generation requests.
- The optional free-form description is intentionally kept short and compact before going to the LLM to reduce token usage and keep prompts efficient.

## Useful commands

Backend:
```bash
cd backend
npm install
npm run dev
npm start
```

Frontend:
```bash
cd frontend
npm install
npm run dev
npm run build
npm run preview
```

## Summary

This repository is a practical AI-powered trip planner that combines a modern React UI with a Node.js API and Gemini-based itinerary generation. It is designed to help users quickly build and customize travel plans without manually creating itineraries from scratch.
