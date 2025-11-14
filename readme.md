An advanced investment simulation dashboard that provides portfolio projections, optimized investment strategies, bank FD comparison, AI-powered financial summaries (Gemini), and interactive charts including:

📈 Growth Projection Chart

📊 Optimized vs Bank FD Comparison

🥧 Asset Allocation Pie Chart

🎚 Risk Profile Toggle (Low / Medium / High)

🤖 Google Gemini AI Summary

⚡ FastAPI backend

⚛ React + Tailwind + Recharts frontend

🚀 Features
Frontend

Beautiful UI with Tailwind CSS + gradients

Interactive charts (Recharts)

Risk profile re-simulation

Optimized vs Bank FD comparison

Pie chart allocation

Gemini-powered AI summary

Fully responsive modern dashboard

Backend

FastAPI

AI summary endpoint

Portfolio simulation

No database required

📁 Project Structure
project/
│── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── ai.py
│   │   ├── simulate.py
│   ├── venv/
│   ├── requirements.txt
│── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   ├── index.html
│   ├── package.json
│── README.md

🧩 Backend Setup (FastAPI)
1. Go to backend folder
cd backend

2. Create virtual environment
python -m venv venv

3. Activate virtual environment
Windows:
venv\Scripts\activate

Mac/Linux:
source venv/bin/activate

4. Install dependencies
pip install -r requirements.txt

5. Set environment variable

Create a file:

backend/.env


Paste:

GEMINI_API_KEY=YOUR_API_KEY_HERE


You get the key from → https://aistudio.google.com/

6. Run backend
uvicorn app.main:app --reload --port 8000

✔ Backend running at:

http://localhost:8000/docs

🧩 Frontend Setup (React + Vite)
1. Go to frontend folder
cd frontend

2. Install dependencies
npm install


If you see “recharts not found”, run:

npm install recharts

3. Add environment file

Create:

frontend/.env


Add:

VITE_API_URL=http://localhost:8000

4. Start frontend
npm run dev

✔ Frontend running at:

http://localhost:5173

🧪 Local Testing Checklist
Service	Command	URL
Backend	uvicorn app.main:app --reload --port 8000	http://localhost:8000/docs

Frontend	npm run dev	http://localhost:5173
🌐 Deploying the Backend

You can deploy FastAPI on:

🚀 Render (Recommended)

Create New Web Service

Select your GitHub repo

Set environment → GEMINI_API_KEY

Build command:

pip install -r backend/requirements.txt


Start command:

uvicorn app.main:app --host 0.0.0.0 --port $PORT

🌐 Deploying the Frontend (Vercel)

Go to vercel.com

Import frontend folder

Add environment:

VITE_API_URL = https://your-backend-url.onrender.com


Deploy 🎉

🧠 API Endpoints Summary
Portfolio Simulation
POST /api/simulate


Body:

{
  "amount": 5000,
  "risk": 7,
  "horizon": 10,
  "goal": "Retirement"
}

Gemini AI Summary
POST /api/ai/summary


Body:

{
  "allocation": {"equity": 60, "bonds": 40},
  "horizon": 10,
  "expected_final": 1768344,
  "goal": "Retirement"
}

🔥 Production Build
Frontend:
npm run build


Output inside:

frontend/dist/

Backend (nothing to build):

Just deploy

Or run:

uvicorn app.main:app --host 0.0.0.0 --port 8000

❤️ Credits & Notes

Built using:

FastAPI

React + Tailwind + Recharts

Google Gemini AI

Modern UI/UX applied