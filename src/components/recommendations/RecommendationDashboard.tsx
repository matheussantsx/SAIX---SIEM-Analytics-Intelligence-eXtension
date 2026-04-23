"use client";

import { useState } from "react";
import type { RecommendationDTO, RecommendationsResponse } from "@/lib/types";
import { RecommendationCard } from "./RecommendationCard";
import { Card } from "@/components/ui/Card";

interface Props {
  data: RecommendationsResponse;
  onStartOver: () => void;
}

type Filter = "all" | "highly_recommended" | "partially_recommended" | "not_recommended";

const FILTER_LABELS: Record<Filter, string> = {
  all: "All",
  highly_recommended: "Highly Recommended",
  partially_recommended: "Partial",
  not_recommended: "Not Recommended",
};

const BUCKET_CONFIG = [
  {
    key: "highly_recommended" as const,
    label: "Highly Recommended",
    borderColor: "border-l-green-500",
    headerBg: "bg-green-50",
    headerText: "text-green-800",
    countBg: "bg-green-100 text-green-800",
  },
  {
    key: "partially_recommended" as const,
    label: "Partially Recommended",
    borderColor: "border-l-amber-500",
    headerBg: "bg-amber-50",
    headerText: "text-amber-800",
    countBg: "bg-amber-100 text-amber-800",
  },
  {
    key: "not_recommended" as const,
    label: "Not Recommended",
    borderColor: "border-l-red-400",
    headerBg: "bg-red-50",
    headerText: "text-red-800",
    countBg: "bg-red-100 text-red-800",
  },
];

export function RecommendationDashboard({ data, onStartOver }: Props) {
  const [filter, setFilter] = useState<Filter>("all");

  const allRecs: RecommendationDTO[] = [
    ...data.highly_recommended,
    ...data.partially_recommended,
    ...data.not_recommended,
  ];
  const total = allRecs.length;

  const filteredBuckets = BUCKET_CONFIG.filter(
    (b) => filter === "all" || filter === b.key
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600">
                <svg className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h1 className="text-base font-bold text-gray-900">SAIX</h1>
                <p className="text-xs text-gray-500">Detection Recommendations</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onStartOver}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Start Over
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Summary bar */}
        <div className="mb-6 grid grid-cols-3 gap-4">
          {BUCKET_CONFIG.map((b) => (
            <div
              key={b.key}
              className={`rounded-xl border border-gray-200 bg-white p-4 shadow-sm border-l-4 ${b.borderColor}`}
            >
              <p className="text-2xl font-bold text-gray-900">
                {data[b.key].length}
              </p>
              <p className="mt-0.5 text-sm text-gray-500">{b.label}</p>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto">
          {(Object.keys(FILTER_LABELS) as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-brand-600 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {FILTER_LABELS[f]}
              {f === "all" && (
                <span className="ml-1.5 rounded-full bg-white/20 px-1.5 text-xs">
                  {total}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Recommendation panels */}
        <div className="space-y-8">
          {filteredBuckets.map((bucket) => {
            const recs = data[bucket.key];
            if (recs.length === 0) return null;
            return (
              <div key={bucket.key}>
                <div className={`mb-3 flex items-center gap-3 rounded-lg px-4 py-2 ${bucket.headerBg}`}>
                  <h2 className={`text-sm font-semibold ${bucket.headerText}`}>
                    {bucket.label}
                  </h2>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${bucket.countBg}`}>
                    {recs.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {recs.map((rec) => (
                    <Card
                      key={rec.ruleId}
                      className={`border-l-4 ${bucket.borderColor}`}
                    >
                      <RecommendationCard rec={rec} />
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
