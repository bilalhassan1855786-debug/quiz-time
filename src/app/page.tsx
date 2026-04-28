"use client";

import { useState } from "react";
import StartForm from "@/components/StartForm";
import QuizCard from "@/components/QuizCard";
import ResultCard from "@/components/ResultCard";
import { generateQuiz } from "@/lib/gemini";
import { Question } from "@/types/quiz";

export default function Page() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);

  // START QUIZ (AI CALL)
  const startQuiz = async (data: {
    cls: string;
    subject: string;
    topic: string;
  }) => {
    setLoading(true);

    const q = await generateQuiz(data.topic);

    setQuestions(q);
    setStarted(true);
    setLoading(false);
  };

  const handleAnswer = (opt: string) => {
    if (opt === questions[index].answer) {
      setScore((prev) => prev + 1);
    }

    if (index + 1 >= questions.length) {
      setStarted(false);
    } else {
      setIndex((prev) => prev + 1);
    }
  };

  const restart = () => {
    setQuestions([]);
    setIndex(0);
    setScore(0);
    setStarted(false);
  };

  // 🔄 LOADING SCREEN
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <h1 className="text-xl animate-pulse">
          🤖 Generating Quiz...
        </h1>
      </div>
    );
  }

  // START SCREEN
  if (!started && questions.length === 0) {
    return <StartForm onStart={startQuiz} />;
  }

  // RESULT
  if (!started && questions.length > 0) {
    return (
      <ResultCard
        score={score}
        total={questions.length}
        onRestart={restart}
      />
    );
  }

  // QUIZ
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-[420px] bg-white/10 p-6 rounded-xl">

        <QuizCard
          question={questions[index]}
          onAnswer={handleAnswer}
        />

        <p className="mt-4 text-sm text-gray-300">
          Score: {score}
        </p>

      </div>
    </div>
  );
}