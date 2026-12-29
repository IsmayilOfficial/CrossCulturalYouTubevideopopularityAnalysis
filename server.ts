import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize GoogleGenAI server-side
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || '',
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  // API route for AI insights
  app.post('/api/ai-insights', async (req, res) => {
    try {
      const { country, topic } = req.body;
      const prompt = `Analyze cross-cultural YouTube video popularity trends for ${country || 'India, Russia, and the UK'}, specifically focusing on ${topic || 'engagement rates, category preferences, and title length impact'}. Provide structured, insightful analytics commentary in 3 concise paragraphs.`;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction: 'You are an expert YouTube data scientist and cross-cultural media analyst.',
        store: false,
      });

      res.json({ insight: interaction.output_text || 'No insights generated.' });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: error.message || 'Failed to generate AI insights' });
    }
  });

  // Vite middleware for frontend development
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  const port = 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer();
