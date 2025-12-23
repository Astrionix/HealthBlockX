
const fetch = global.fetch;

/* 
 * Gemini Vision Service 
 * Analyzes X-rays/MRIs provided as base64
 */
async function analyzeImage(imageBase64, mimeType) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return "Gemini API Key missing. Skipping analysis.";

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    const payload = {
        contents: [
            {
                parts: [
                    { text: "Analyze this medical image (X-Ray/MRI/Scan). Identify any anomalies, potential diagnosis, and suggest next steps. Be professional but clear. Format as Markdown." },
                    {
                        inline_data: {
                            mime_type: mimeType || "image/jpeg",
                            data: imageBase64
                        }
                    }
                ]
            }
        ]
    };

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        return data.candidates[0].content.parts[0].text;
    } catch (error) {
        console.error("Gemini Image Error:", error.message);
        return "AI Image Analysis unavailable.";
    }
}

/*
 * Gemini Text Service (for PDFs/Reports)
 */
async function analyzeText(textContent) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return "Gemini API Key missing.";

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;

    const payload = {
        contents: [
            {
                parts: [
                    { text: `Analyze this medical text/report. Summarize key findings, abnormal values, and recommendations.\n\nDOCUMENT:\n${textContent.substring(0, 8000)}` }
                ]
            }
        ]
    };

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        return data.candidates[0].content.parts[0].text;
    } catch (error) {
        console.error("Gemini Text Error:", error.message);
        return "AI Text Analysis unavailable.";
    }
}

/*
 * Groq Chat Service
 */
async function chatWithAssistant(query, contextData) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error("GROQ_API_KEY not set");

    const url = "https://api.groq.com/openai/v1/chat/completions";

    const systemPrompt = `You are Jarvis, an advanced AI medical assistant. 
  Context from patient records: ${contextData.substring(0, 5000)}. 
  
  Behavior:
  - Be precise, empathetic, and professional.
  - If the user asks about their specific records, refer to the Context.
  - If the Context is empty, ask them to upload a record first.
  - Keep answers concise (under 3 sentences) unless asked for detail.
  `;

    const payload = {
        model: "llama3-70b-8192",
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: query }
        ],
        temperature: 0.5,
        max_tokens: 500
    };

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });
        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        return data.choices[0].message.content;
    } catch (error) {
        console.error("Groq Error:", error);
        return "I'm having trouble connecting to the medical database right now.";
    }
}

module.exports = { analyzeImage, analyzeText, chatWithAssistant };
