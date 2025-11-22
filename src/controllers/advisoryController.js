import "dotenv/config";

// Simple AI advisory controller. If OPENAI_API_KEY is not set,
// it returns a mock advisory response so the frontend and DMs work.
// When you add a real key, it will try to call the OpenAI chat completions API.

const buildMockResponse = (query) => {
  const trimmed = (query || "").trim();
  return {
    disease: trimmed
      ? `Demo analysis for: ${trimmed.slice(0, 80)}...`
      : "Demo: possible nutrient deficiency",
    confidence: 65,
    recommendations: [
      "This is a demo AI response.",
      "Configure OPENAI_API_KEY in agro-link-api/.env to use a real model.",
      "Once configured, the assistant will provide crop-specific diagnostics.",
    ],
    urgent: "Monitor the affected plants closely for the next 3-5 days.",
    preventive:
      "Practice crop rotation, avoid waterlogging, and apply balanced fertilizer based on soil testing.",
  };
};

export const analyzeAdvisory = async (req, res) => {
  try {
    const { query } = req.body || {};

    if (!query || !query.trim()) {
      return res.status(400).json({
        success: false,
        error: "Query text is required for analysis.",
      });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    // If no key, return a mock response so the UI still works
    if (!apiKey) {
      const mock = buildMockResponse(query);
      return res.json({ success: true, data: mock, mock: true });
    }

    // Call OpenAI's chat completions API using the global fetch (Node 18+).
    // You must ensure your runtime is Node 18+ or install a fetch polyfill.
    const systemPrompt =
      "You are an expert agricultural advisor. Given a farmer's description of a crop/animal issue, " +
      "analyze it and respond ONLY as strict JSON with this shape: " +
      '{"disease":"string","confidence":number,"recommendations":["string"],"urgent":"string","preventive":"string"}. ' +
      "Do not include backticks or any surrounding text.";

    const userPrompt =
      "Farmer description: " +
      query +
      "\n\nReturn only JSON as specified. If unsure, still provide best-effort guidance.";

    let aiData = null;

    try {
      const response = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt },
            ],
            temperature: 0.2,
          }),
        }
      );

      if (!response.ok) {
        console.error("OpenAI API error status:", response.status);
        const text = await response.text();
        console.error("OpenAI API error body:", text);
        aiData = buildMockResponse(query);
      } else {
        const json = await response.json();
        const content = json?.choices?.[0]?.message?.content || "{}";

        try {
          aiData = JSON.parse(content);
        } catch (parseErr) {
          console.error(
            "Failed to parse AI JSON, falling back to mock:",
            parseErr
          );
          aiData = buildMockResponse(query);
        }
      }
    } catch (err) {
      console.error("Error calling OpenAI API, falling back to mock:", err);
      aiData = buildMockResponse(query);
    }

    return res.json({ success: true, data: aiData, mock: !apiKey });
  } catch (error) {
    console.error("Advisory analysis error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to analyze advisory request.",
    });
  }
};

export default {
  analyzeAdvisory,
};
