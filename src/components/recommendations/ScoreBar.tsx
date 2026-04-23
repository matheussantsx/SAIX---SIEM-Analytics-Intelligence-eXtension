interface ScoreBarProps {
  score: number;
}

export function ScoreBar({ score }: ScoreBarProps) {
  const color =
    score >= 60 ? "bg-green-500" : score >= 30 ? "bg-amber-500" : "bg-red-400";

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 overflow-hidden rounded-full bg-gray-100 h-2">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="w-8 text-right text-sm font-semibold tabular-nums text-gray-700">
        {score}
      </span>
    </div>
  );
}
