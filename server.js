import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

console.log("ENV KEY:", process.env.HF_API_KEY);


// import { generateCodeFromGemini } from "./services/gemini.service.js";
import { generateCodeFromAI } from "./services/ai.service.js";

console.log("KEY EXISTS:", !!process.env.HF_API_KEY);



const app = express();
app.use(cors());
app.use(express.json());

// app.post("/api/generate", async (req, res) => {
//   try {
//     const { prompt, framework } = req.body;

//     if (!prompt) {
//       return res.status(400).json({ error: "Prompt is required" });
//     }

//     const code = await generateCodeFromGemini({ prompt, framework });
//     res.json({ code });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Gemini generation failed" });
//   }
// });

app.post("/api/generate", async (req, res) => {
  try {
    const { prompt, framework } = req.body;

    const code = await generateCodeFromAI({ prompt, framework });
    res.json({ code });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI generation failed" });
  }
});


app.listen(process.env.PORT, () => {
  console.log(`🚀 Backend running on port ${process.env.PORT}`);
});
