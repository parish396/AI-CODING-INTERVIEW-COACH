import express from 'express';
import OpenAI from 'openai';

const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post('/prompt', async (req, res) => {
  const { question } = req.body;
  if (!question) {
    return res.status(400).json({ error: 'Question is required.' });
  }

  try {
    const prompt = `You are an AI coding interview coach. Help the user with a clear technical answer, sample code, and explanation. Question: ${question}`;
    const completion = await openai.responses.create({
      model: 'gpt-4.1-mini',
      input: prompt,
      max_tokens: 800,
    });
    const text = completion.output[0]?.content[0]?.text || completion.output_text || '';
    res.json({ answer: text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'AI service error.' });
  }
});

export default router;
