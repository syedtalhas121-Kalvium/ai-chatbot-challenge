# AI Chatbot Assistant

## What I Built
A minimal, fully functional AI chatbot featuring a Node.js Express backend and a vanilla JavaScript frontend. It securely handles conversation context across requests, ensuring the assistant remembers previous messages within the session.

## API and Model
* **API:** OpenRouter API  
* **Model:** `openai/gpt-4o-mini`  
* **Why backend only:** Storing API keys in frontend JavaScript exposes them to anyone using browser DevTools (Network tab or view source), allowing malicious actors to steal and abuse your paid API quota. A backend proxy keeps the API key strictly server-side (`process.env.OPENROUTER_API_KEY`) and never exposes it to the browser.  
* **Fallback provider:** Google Gemini API (via Google AI Studio free tier). Switching providers requires changing two things in the code:
  1. The API base URL (endpoint) to `https://generativelanguage.googleapis.com/v1beta/openai/`.
  2. The model name to `gemini-1.5-flash`.

## Live Deployment
* **Frontend:** [https://syedtalhas121-ai-chatbot.netlify.app](https://syedtalhas121-ai-chatbot.netlify.app) *(or deployed Netlify/Vercel URL)*  
* **Backend:** [https://ai-chatbot-backend-937k.onrender.com](https://ai-chatbot-backend-937k.onrender.com) *(or deployed Render URL)*

---

## Getting Started Locally

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Fill in your OPENROUTER_API_KEY in .env
npm start
```

### 2. Frontend Setup
Open `frontend/index.html` in your browser or serve it via Live Server.
