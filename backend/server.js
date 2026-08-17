const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health check route
app.get('/', (req, res) => {
  res.send('AI Chatbot Backend is running.');
});

// Chat route
app.post('/chat', async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Invalid request: messages array is required.' });
    }

    const apiKey = process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY;
    const apiBase = process.env.OPENROUTER_API_KEY 
      ? 'https://openrouter.ai/api/v1/chat/completions' 
      : (process.env.OPENAI_API_BASE ? `${process.env.OPENAI_API_BASE}/chat/completions` : 'https://api.openai.com/v1/chat/completions');
    const model = process.env.OPENROUTER_API_KEY ? 'openai/gpt-4o-mini' : 'gpt-4o-mini';

    if (!apiKey) {
      return res.status(500).json({ error: 'Server configuration error: API key not set.' });
    }

    const response = await fetch(apiBase, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        ...(process.env.OPENROUTER_API_KEY ? {
          'HTTP-Referer': 'https://github.com/kalviumcommunity/Project-Engineering',
          'X-Title': 'AI Chatbot Challenge'
        } : {})
      },
      body: JSON.stringify({
        model: model,
        messages: messages
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('AI API error:', data);
      return res.status(response.status).json({ error: data.error || 'Failed to fetch AI response.' });
    }

    // Extract reply from OpenAI / OpenRouter response format
    const reply = data.choices && data.choices[0] ? data.choices[0] : null;
    res.json({ reply });
  } catch (error) {
    console.error('Server error in /chat:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
