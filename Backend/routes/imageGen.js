import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const router = express.Router();

// Middleware
router.use(cors());
router.use(express.json());
router.use(express.urlencoded({ extended: true }));

// Initialize Google GenAI
const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY, // keep in .env
});

// Route to generate product image
router.post("/generate-image", async (req, res) => {
  try {
    const { choice, productTypes, companyName, themeColour, place, lang } = req.body;

    if (!choice || !companyName || !themeColour || !productTypes || !place || !lang) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Prompt for image generation
    const prompt = `Create a ${choice} for a type of product: ${productTypes}, 
    for a company named ${companyName}, with a theme colour of ${themeColour}. 
    The company is based in ${place}, reflect the culture of ${place}, 
    use ${lang} language text if needed. 
    The design should be simple, subtle, eye-catching, creative, and unique.`;

    // Call Imagen model
    const response = await ai.models.generateImages({
      model: "imagen-4.0-generate-001",
      prompt,
      config: { numberOfImages: 1 },
    });

    // Get base64 image
    const imgBytes = response.generatedImages[0].image.imageBytes;

    // Send image back
    res.json({
      image: `data:image/png;base64,${imgBytes}`,
    });
  } catch (err) {
    console.error("Error generating image:", err);
    res.status(500).json({ error: "Failed to generate image" });
  }
});

export default router;
