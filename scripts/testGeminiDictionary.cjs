const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
async function test() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Genera un array JSON con 2 conceptos de programación con la letra A. Estructura: [{"letter":"A", "term":"", "definition":"", "implementation":""}]`,
      config: {
        temperature: 0.1,
        responseMimeType: "application/json",
      }
    });
    console.log(response.text);
  } catch (e) { console.error("ERR:", e.message); }
}
test();
