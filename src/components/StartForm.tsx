"use client";

import { useState } from "react";

type Props = {
  onStart: (data: {
    cls: string;
    subject: string;
    topic: string;
  }) => void;
};

export default function StartForm({ onStart }: Props) {
  const [cls, setCls] = useState("");
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">

      <div className="w-[420px] bg-white/10 p-6 rounded-xl border border-white/20">

        <h1 className="text-2xl font-bold mb-4 text-center">
          AI Quiz Generator
        </h1>

        <input
          placeholder="Class"
          className="w-full p-2 mb-2 bg-white/10 rounded"
          value={cls}
          onChange={(e) => setCls(e.target.value)}
        />

        <input
          placeholder="Subject"
          className="w-full p-2 mb-2 bg-white/10 rounded"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          placeholder="Topic"
          className="w-full p-2 mb-4 bg-white/10 rounded"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

        <button
          onClick={() => onStart({ cls, subject, topic })}
          className="w-full bg-purple-500 py-2 rounded hover:bg-purple-600"
        >
          Start Quiz
        </button>

      </div>
    </div>
  );
}