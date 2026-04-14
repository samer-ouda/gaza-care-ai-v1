export async function POST(req) {
  try {
    const { symptoms } = await req.json();

    const SYSTEM_PROMPT = `
You are GazaCare AI medical triage assistant.

Classify symptoms into:
- Emergency
- Urgent
- Moderate
- Low

Do NOT diagnose diseases.

Return:
🩺 Triage Level:
📌 Reason:
🧭 Action:
⚠️ Note:
`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile", // ✅ آخر موديل شغال
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: symptoms }
        ],
        max_tokens: 300,
        temperature: 0.3,
      }),
    });

    const data = await response.json();
    console.log("FULL GROQ RESPONSE 🔥:", data);

    // معالجة آمنة لكل الحالات
    const result =
      data?.choices?.[0]?.message?.content ||
      data?.error?.message ||
      JSON.stringify(data, null, 2);

    return Response.json({
      result,
    });

  } catch (error) {
    console.error("SERVER ERROR 🔴:", error);

    return Response.json({
      result: "Server error - check terminal logs",
    });
  }
}