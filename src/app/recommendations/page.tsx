"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RecommendationDashboard } from "@/components/recommendations/RecommendationDashboard";
import type { RecommendationsResponse } from "@/lib/types";

function RecommendationsContent() {
  const router = useRouter();
  const params = useSearchParams();
  const environmentId = params.get("environmentId");

  const [data, setData] = useState<RecommendationsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!environmentId) {
      setError("No environment ID provided.");
      setLoading(false);
      return;
    }
    fetch(`/api/recommendations?environmentId=${environmentId}`)
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load recommendations");
        return r.json();
      })
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }, [environmentId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-brand-600 border-t-transparent" />
          <p className="text-sm text-gray-500">Generating your recommendations…</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-medium text-red-600">{error ?? "Something went wrong."}</p>
          <button
            type="button"
            onClick={() => router.push("/onboarding")}
            className="mt-4 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  return (
    <RecommendationDashboard
      data={data}
      onStartOver={() => router.push("/onboarding")}
    />
  );
}

export default function RecommendationsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-600 border-t-transparent" />
        </div>
      }
    >
      <RecommendationsContent />
    </Suspense>
  );
}
