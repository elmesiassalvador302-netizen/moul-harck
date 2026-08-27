import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set in environment");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "Akinator Ciberseguridad" });
  });

  // AI Security Diagnostics & Deep Dive
  app.post("/api/gemini/analyze", async (req, res) => {
    try {
      const { prompt, symptoms, threatContext } = req.body;
      
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(200).json({
          fallback: true,
          message: "API Key de Gemini no configurada. Utilizando base de conocimiento local estructurada."
        });
      }

      const ai = getAI();
      const systemInstruction = `Eres el Genio Akinator de Ciberseguridad y Perito Forense Digital.
Tu misión es diagnosticar problemas informáticos y de seguridad con precisión técnica y tono amigable, misterioso pero altamente profesional.
Responde siempre en Español, estructurando la respuesta claramente con:
1. 🎯 Diagnóstico principal y vector de infección probable.
2. ⚠️ Nivel de riesgo (Bajo / Medio / Alto / Crítico).
3. 🛠️ Acciones inmediatas según nivel (Fácil, Intermedio, Avanzado, Forense).
4. 💻 Comandos específicos listos para ejecutar (PowerShell, Bash o CMD) si aplica.
Mantén explicaciones claras, didácticas y accionables sin rodeos.`;

      const userMessage = `Contexto del caso:
- Síntomas reportados: ${JSON.stringify(symptoms || prompt)}
- Amenaza sospechada: ${threatContext || "No especificada"}
- Pregunta del usuario: ${prompt || "Proporciona un diagnóstico forense detallado y plan de remediación."}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: userMessage,
        config: {
          systemInstruction,
          temperature: 0.3,
        }
      });

      res.json({
        analysis: response.text,
        timestamp: new Date().toISOString()
      });
    } catch (error: any) {
      console.error("Gemini AI error:", error);
      let errorMessage = error.message || "Error al procesar consulta con IA";
      if (errorMessage.includes("503") || errorMessage.includes("UNAVAILABLE") || errorMessage.includes("high demand")) {
        errorMessage = "El oráculo de IA (Gemini) está experimentando alta demanda (Error 503). Por favor, intenta de nuevo en unos momentos.";
      }
      res.status(503).json({ error: errorMessage });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Akinator Ciberseguridad] Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
