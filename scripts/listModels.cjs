const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
async function test() {
  try {
    const res = await ai.models.list();
    for await (const page of res) {
      for (const m of page.models) {
        if(m.name.includes("flash") || m.name.includes("pro"))
        console.log(m.name);
      }
    }
  } catch (e) { console.error(e.message); }
}
test();
