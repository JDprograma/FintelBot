import express from "express";
import ViteExpress from "vite-express";
import OpenAI from "openai";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_API_KEY,
});

app.get("/api", (req, res) => {
  res.send("✅ API FINTEL activa");
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages,
    });
    res.json(completion.choices[0].message);
  } catch (err) {
    console.error("❌ Error OpenAI:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// 🔥 Aquí Vite y Express corren en el mismo proceso
ViteExpress.listen(app, 5173, () =>
  console.log("🚀 FINTEL + VITE corriendo en http://localhost:5173")
);
