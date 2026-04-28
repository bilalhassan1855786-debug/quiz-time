import { GoogleGenerativeAI } from "@google/generative-ai";
import { Question } from "@/types/quiz";

const genAI = new GoogleGenerativeAI(
  process.env.NEXT_PUBLIC_GEMINI_API_KEY!
);

export async function generateQuiz(topic: string): Promise<Question[]> {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-pro",
    });

    const prompt = `
Generate 15 MCQs about "${topic}".

Rules:
- Each question must have 3 options
- Only 1 correct answer
- Keep questions simple and clear

Return ONLY valid JSON like:
[
 {
   "q": "question text",
   "options": ["A", "B", "C"],
   "answer": "correct option"
 }
]
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // 🔥 CLEAN JSON (important fix)
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed: Question[] = JSON.parse(cleaned);

    return parsed;
  } catch (error) {
    console.error("Gemini Error:", error);

    // fallback (important)
    return [
      {
        q: "Failed to load AI questions. Try again.",
        options: ["Retry", "Refresh", "Ignore"],
        answer: "Retry",
      },
    ];
  }
}