import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const analyzeResumeWithAI = async (resumeText) => {
  const prompt = `
Analyze this resume and return ONLY JSON:

{
  "score": number,
  "skills": [],
  "missingSkills": [],
  "suggestions": []
}

Resume:
${resumeText}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3,
  });

  return response.choices[0].message.content;
};