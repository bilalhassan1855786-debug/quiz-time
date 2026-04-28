export default function ProgressBar({ value }: { value: number }) {
  return (
    <div className="w-full bg-white/20 h-2 rounded mb-4">
      <div
        className="h-2 bg-purple-500 rounded transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}