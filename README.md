# AI Coding Interview Coach

Full-stack scaffold for an AI-powered coding interview coach with authentication.

## Structure

- `server/` — Node.js + Express backend
- `client/` — React frontend

## Setup

1. Install dependencies for backend:
   - `cd server && npm install`
2. Install dependencies for frontend:
   - `cd ../client && npm install`
3. Set environment variables:
   - `OPENAI_API_KEY` for AI calls
   - `JWT_SECRET` for authentication
4. Run backend:
   - `cd server && npm run dev`
5. Run frontend:
   - `cd client && npm start`

## Notes

- This scaffold includes local auth and a coaching chat flow.
- Replace `OPENAI_API_KEY` with your OpenAI key.
