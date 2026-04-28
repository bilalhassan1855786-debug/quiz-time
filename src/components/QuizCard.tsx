"use client";

import { Question } from "@/types/quiz";

type Props = {
  question: Question;
  onAnswer: (opt: string) => void;
};

export default function QuizCard({ question, onAnswer }: Props) {
  return (
    <div>

      <h2 className="text-lg font-semibold mb-4">
        {question.q}
      </h2>

      <div className="space-y-2">
        {question.options.map((opt) => (
          <button
            key={opt}
            onClick={() => onAnswer(opt)}
            className="w-full bg-white/10 p-2 rounded hover:bg-purple-500"
          >
            {opt}
          </button>
        ))}
      </div>

    </div>
  );
}