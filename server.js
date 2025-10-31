// server.js
import express from "express";
import OpenAI from "openai";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// 🧠 OpenAI client (usa variable de entorno del servidor)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // ⬅️ en Render la variable se llama así
});

// API
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages,
      temperature: 0.7,
    });
    res.json(completion.choices?.[0]?.message ?? { content: "Sin respuesta" });
  } catch (err) {
    console.error("OpenAI error:", err?.message || err);
    res.status(500).json({ error: err?.message || "Error en OpenAI" });
  }
});

// 🗂️ servir archivos estáticos del build de Vite
const distPath = path.join(__dirname, "dist");
app.use(express.static(distPath));

// Healthcheck opcional
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// 🎯 SPA fallback (cualquier ruta del front)
app.get("*", (_req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

// 🚀 start
const PORT = process.env.PORT || 3001;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ FINTEL listo en http://0.0.0.0:${PORT}`);
});
