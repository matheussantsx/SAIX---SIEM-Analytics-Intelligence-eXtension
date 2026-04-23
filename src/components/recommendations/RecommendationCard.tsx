"use client";

import { useState } from "react";
import type { RecommendationDTO } from "@/lib/types";
import { MitreBadge } from "./MitreBadge";
import { ScoreBar } from "./ScoreBar";
import { SourceList } from "./SourceList";

const COMPLEXITY_LABELS = ["", "Low", "Low-Med", "Medium", "Med-High", "High"];
const VALUE_LABELS = ["", "Low", "Low-Med", "Medium", "High", "Critical"];

interface Props {
  rec: RecommendationDTO;
}

export function RecommendationCard({ rec }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="space-y-3 p-4">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-gray-900">{rec.ruleName}</h3>
        <div className="flex shrink-0 gap-2">
          <span className="rounded px-2 py-0.5 text-xs text-gray-500 bg-gray-100">
            Complexity: {COMPLEXITY_LABELS[rec.complexity]}
          </span>
          <span className="rounded px-2 py-0.5 text-xs text-gray-500 bg-gray-100">
            Value: {VALUE_LABELS[rec.value]}
          </span>
        </div>
      </div>

      {/* MITRE badges */}
      <MitreBadge
        tacticId={rec.tacticId}
        tactic={rec.tactic}
        techniqueId={rec.techniqueId}
        technique={rec.technique}
      />

      {/* Score bar */}
      <ScoreBar score={rec.score} />

      {/* Justification */}
      <p className="text-sm text-gray-600">{rec.justification}</p>

      {/* Required sources */}
      <SourceList sources={rec.requiredSources} label="Required Sources" />

      {/* Optional sources toggle */}
      {rec.optionalSources.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-xs font-medium text-brand-600 hover:underline"
          >
            {expanded ? "Hide" : "Show"} optional sources ({rec.optionalSources.length})
          </button>
          {expanded && (
            <div className="mt-2">
              <SourceList sources={rec.optionalSources} label="Optional Sources" />
            </div>
          )}
        </div>
      )}

      {/* Rule description */}
      <p className="text-xs text-gray-400">{rec.description}</p>
    </div>
  );
}
