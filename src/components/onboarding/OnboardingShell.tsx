"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Step1_SIEM } from "./Step1_SIEM";
import { Step2_Platforms } from "./Step2_Platforms";
import { Step3_Tools } from "./Step3_Tools";
import { Step4_DataSources } from "./Step4_DataSources";
import { Step5_Priorities } from "./Step5_Priorities";
import type { CreateEnvironmentRequest, OnboardingFormData } from "@/lib/types";

const TOTAL_STEPS = 5;

const STEP_TITLES = [
  "SIEM & Deployment",
  "Platforms",
  "Security Tools",
  "Data Sources",
  "Risk Priorities",
];

function canAdvance(step: number, formData: OnboardingFormData): boolean {
  if (step === 1) return !!formData.siem && !!formData.deployModel;
  if (step === 2) return formData.platforms.length > 0;
  if (step === 5) return formData.priorities.length > 0;
  return true;
}

function buildRequest(formData: OnboardingFormData): CreateEnvironmentRequest {
  return {
    siem: formData.siem,
    deployModel: formData.deployModel,
    platforms: formData.platforms,
    tools: Object.entries(formData.tools)
      .filter(([, name]) => name.trim() !== "" || true)
      .map(([category, name]) => ({ category, name: name.trim() })),
    dataSources: Object.entries(formData.dataSources).map(
      ([dataSourceId, status]) => ({ dataSourceId, status })
    ),
    priorities: formData.priorities.map((priority, index) => ({
      priority,
      rank: index + 1,
    })),
  };
}

export function OnboardingShell() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<OnboardingFormData>({
    siem: "",
    deployModel: "",
    platforms: [],
    tools: {},
    dataSources: {},
    priorities: [],
  });

  const handleNext = () => {
    if (step < TOTAL_STEPS) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/environments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildRequest(formData)),
      });
      if (!res.ok) throw new Error("Failed to create environment");
      const { environmentId } = await res.json();
      router.push(`/recommendations?environmentId=${environmentId}`);
    } catch {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600">
              <svg className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900">SAIX</h1>
              <p className="text-xs text-gray-500">SIEM Rule Recommendation</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        {/* Progress */}
        <div className="mb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
            {STEP_TITLES[step - 1]}
          </p>
          <ProgressBar current={step} total={TOTAL_STEPS} />
        </div>

        {/* Step content */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          {step === 1 && <Step1_SIEM formData={formData} setFormData={setFormData} />}
          {step === 2 && <Step2_Platforms formData={formData} setFormData={setFormData} />}
          {step === 3 && <Step3_Tools formData={formData} setFormData={setFormData} />}
          {step === 4 && <Step4_DataSources formData={formData} setFormData={setFormData} />}
          {step === 5 && <Step5_Priorities formData={formData} setFormData={setFormData} />}
        </div>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <Button
            variant="secondary"
            onClick={handleBack}
            disabled={step === 1}
          >
            Back
          </Button>
          {step < TOTAL_STEPS ? (
            <Button
              onClick={handleNext}
              disabled={!canAdvance(step, formData)}
            >
              Next
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!canAdvance(step, formData) || submitting}
            >
              {submitting ? "Generating recommendations…" : "Get Recommendations"}
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}
