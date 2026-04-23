"use client";

import { useEffect, useState } from "react";
import type { DataSourceDTO, DataSourceStatus, OnboardingFormData } from "@/lib/types";

interface Props {
  formData: OnboardingFormData;
  setFormData: (data: OnboardingFormData) => void;
}

const STATUS_OPTIONS: { value: DataSourceStatus; label: string }[] = [
  { value: "onboarded", label: "Onboarded" },
  { value: "available", label: "Available" },
  { value: "unavailable", label: "Unavailable" },
];

const STATUS_COLORS: Record<DataSourceStatus, string> = {
  onboarded: "bg-green-600 text-white",
  available: "bg-amber-500 text-white",
  unavailable: "bg-gray-200 text-gray-600",
};

const CATEGORY_LABELS: Record<string, string> = {
  endpoint: "Endpoint",
  network: "Network",
  cloud: "Cloud",
  email: "Email",
  identity: "Identity",
  auth: "Authentication",
};

export function Step4_DataSources({ formData, setFormData }: Props) {
  const [dataSources, setDataSources] = useState<DataSourceDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/data-sources")
      .then((r) => r.json())
      .then((data) => {
        const sources: DataSourceDTO[] = data.dataSources;
        setDataSources(sources);
        // Initialize all sources to "unavailable" without overwriting existing selections
        const updated = { ...formData.dataSources };
        for (const ds of sources) {
          if (!(ds.id in updated)) {
            updated[ds.id] = "unavailable";
          }
        }
        setFormData({ ...formData, dataSources: updated });
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setStatus = (id: string, status: DataSourceStatus) => {
    setFormData({
      ...formData,
      dataSources: { ...formData.dataSources, [id]: status },
    });
  };

  // Group by category
  const grouped = dataSources.reduce<Record<string, DataSourceDTO[]>>(
    (acc, ds) => {
      (acc[ds.category] ??= []).push(ds);
      return acc;
    },
    {}
  );

  const onboardedCount = Object.values(formData.dataSources).filter(
    (s) => s === "onboarded"
  ).length;

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-6 w-48 animate-pulse rounded bg-gray-200" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 animate-pulse rounded-lg bg-gray-100" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Which data sources are in your SIEM?
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Mark each source as <strong>Onboarded</strong> (in your SIEM),{" "}
            <strong>Available</strong> (exists but not ingested), or{" "}
            <strong>Unavailable</strong>.
          </p>
        </div>
        <span className="ml-4 shrink-0 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
          {onboardedCount} onboarded
        </span>
      </div>

      <div className="mt-6 space-y-6">
        {Object.entries(grouped).map(([category, sources]) => {
          const catOnboarded = sources.filter(
            (s) => formData.dataSources[s.id] === "onboarded"
          ).length;
          return (
            <div key={category}>
              <div className="mb-2 flex items-center gap-2">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                  {CATEGORY_LABELS[category] ?? category}
                </h3>
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                  {catOnboarded}/{sources.length} onboarded
                </span>
              </div>
              <div className="space-y-2">
                {sources.map((ds) => {
                  const current = formData.dataSources[ds.id] ?? "unavailable";
                  return (
                    <div
                      key={ds.id}
                      className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-gray-800">
                          {ds.name}
                        </p>
                        <p className="truncate text-xs text-gray-400">
                          {ds.description}
                        </p>
                      </div>
                      <div className="ml-4 flex shrink-0 overflow-hidden rounded-lg border border-gray-200">
                        {STATUS_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setStatus(ds.id, opt.value)}
                            className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                              current === opt.value
                                ? STATUS_COLORS[opt.value]
                                : "bg-white text-gray-500 hover:bg-gray-50"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
