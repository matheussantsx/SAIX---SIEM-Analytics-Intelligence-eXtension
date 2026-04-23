import type { DataSourceStatus, RecommendationDTO } from "@/lib/types";

type Source = RecommendationDTO["requiredSources"][number];

const STATUS_STYLES: Record<DataSourceStatus, string> = {
  onboarded: "bg-green-100 text-green-800 border-green-200",
  available:  "bg-amber-100 text-amber-800 border-amber-200",
  unavailable: "bg-red-50 text-red-700 border-red-200",
};

const STATUS_DOTS: Record<DataSourceStatus, string> = {
  onboarded:   "bg-green-500",
  available:   "bg-amber-500",
  unavailable: "bg-red-400",
};

const STATUS_LABELS: Record<DataSourceStatus, string> = {
  onboarded:   "Onboarded",
  available:   "Available",
  unavailable: "Missing",
};

interface SourceListProps {
  sources: Source[];
  label: string;
}

export function SourceList({ sources, label }: SourceListProps) {
  if (sources.length === 0) return null;
  return (
    <div>
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {sources.map((src) => (
          <span
            key={src.id}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${STATUS_STYLES[src.userStatus]}`}
            title={STATUS_LABELS[src.userStatus]}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOTS[src.userStatus]}`} />
            {src.name}
          </span>
        ))}
      </div>
    </div>
  );
}
