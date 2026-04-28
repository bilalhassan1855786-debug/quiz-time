import { Question } from "@/types/quiz";

const questionBank = [
  "What is the basic concept of",
  "Explain the importance of",
  "How does",
  "Define",
  "Why do we use",
  "What are the advantages of",
];

export function generateQuestions(topic: string): Question[] {
  const questions: Question[] = [];

  for (let i = 1; i <= 15; i++) {
    const base =
      questionBank[Math.floor(Math.random() * questionBank.length)];

    questions.push({
      q: `${base} ${topic}?`,
      options: [
        `${topic} is very important concept`,
        `${topic} helps in understanding basics`,
        `${topic} is not important`, // wrong option
      ],
      answer: `${topic} helps in understanding basics`,
    });
  }

  return questions;
}