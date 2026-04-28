type Props = {
  score: number;
  total: number;
  onRestart: () => void;
};

export default function ResultCard({
  score,
  total,
  onRestart,
}: Props) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">

      <div className="bg-white/10 p-6 rounded-xl text-center w-[350px]">

        <h1 className="text-3xl font-bold mb-3">
          Quiz Completed
        </h1>

        <p className="text-lg">
          Score: {score} / {total}
        </p>

        <button
          onClick={onRestart}
          className="mt-4 bg-purple-500 px-4 py-2 rounded hover:bg-purple-600"
        >
          Restart
        </button>

      </div>
    </div>
  );
}