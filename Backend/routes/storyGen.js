import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const router = express.Router();
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

router.use(cors());
router.use(express.json());
router.use(express.urlencoded({ extended: true }));

// Create client
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Select model
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

router.post('/generate-story', async (req, res) => {
  const { name, materials, place, product, lang } = req.body;

  const prompt = `Create a cultural story to describe 
  product: ${product}
  made of materials: ${materials}
  originated from: ${place}
  with the product name: ${name}
  The story should be engaging and informative. It should talk about the history of ${name}.
  It must not be fictional. It should be realistic. The language should be ${lang}.
  Write in 200 words.`;

  try {
    const result = await model.generateContent(prompt);

    const story = result.response.text();  // ✅ get text properly
    res.json({ story });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate story' });
  }
});

export default router;
