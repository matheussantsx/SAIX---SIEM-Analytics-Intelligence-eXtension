"use client";

import { DEPLOY_MODEL_OPTIONS, SIEM_OPTIONS } from "@/lib/constants";
import type { OnboardingFormData } from "@/lib/types";

interface Props {
  formData: OnboardingFormData;
  setFormData: (data: OnboardingFormData) => void;
}

export function Step1_SIEM({ formData, setFormData }: Props) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Which SIEM are you using?
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Select your primary SIEM platform.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {SIEM_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setFormData({ ...formData, siem: opt.value })}
              className={`rounded-lg border-2 px-4 py-3 text-left text-sm font-medium transition-all ${
                formData.siem === opt.value
                  ? "border-brand-600 bg-brand-50 text-brand-700"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          What is your deployment model?
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Select where your environment primarily runs.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {DEPLOY_MODEL_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() =>
                setFormData({ ...formData, deployModel: opt.value })
              }
              className={`rounded-lg border-2 px-6 py-3 text-sm font-medium transition-all ${
                formData.deployModel === opt.value
                  ? "border-brand-600 bg-brand-50 text-brand-700"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
