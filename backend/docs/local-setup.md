## Backend: local setup
1. `cd backend`
2. `npm install`
3. `npm run dev`
4. Check: http://localhost:3000/api/health should return {"status":"ok"}

## Environment variables
Copy `.env.example` to `.env` and fill in the values.
Never commit `.env`.