"use client";

import { PLATFORM_OPTIONS } from "@/lib/constants";
import type { OnboardingFormData } from "@/lib/types";

interface Props {
  formData: OnboardingFormData;
  setFormData: (data: OnboardingFormData) => void;
}

export function Step2_Platforms({ formData, setFormData }: Props) {
  const toggle = (value: string) => {
    const current = formData.platforms;
    const updated = current.includes(value)
      ? current.filter((p) => p !== value)
      : [...current, value];
    setFormData({ ...formData, platforms: updated });
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900">
        Which platforms are in your environment?
      </h2>
      <p className="mt-1 text-sm text-gray-500">
        Select all systems and environments where you need detection coverage.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {PLATFORM_OPTIONS.map((opt) => {
          const selected = formData.platforms.includes(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => toggle(opt.value)}
              className={`flex items-center gap-3 rounded-lg border-2 px-4 py-3 text-left text-sm font-medium transition-all ${
                selected
                  ? "border-brand-600 bg-brand-50 text-brand-700"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                  selected
                    ? "border-brand-600 bg-brand-600"
                    : "border-gray-300 bg-white"
                }`}
              >
                {selected && (
                  <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              {opt.label}
            </button>
          );
        })}
      </div>
      {formData.platforms.length === 0 && (
        <p className="mt-3 text-sm text-amber-600">
          Select at least one platform to continue.
        </p>
      )}
    </div>
  );
}
