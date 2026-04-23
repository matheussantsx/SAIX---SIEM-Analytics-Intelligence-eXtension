"use client";

import { TOOL_CATEGORIES } from "@/lib/constants";
import type { OnboardingFormData } from "@/lib/types";

interface Props {
  formData: OnboardingFormData;
  setFormData: (data: OnboardingFormData) => void;
}

export function Step3_Tools({ formData, setFormData }: Props) {
  const hasCategory = (cat: string) => cat in formData.tools;

  const toggleCategory = (cat: string) => {
    const updated = { ...formData.tools };
    if (hasCategory(cat)) {
      delete updated[cat];
    } else {
      updated[cat] = "";
    }
    setFormData({ ...formData, tools: updated });
  };

  const setToolName = (cat: string, name: string) => {
    setFormData({ ...formData, tools: { ...formData.tools, [cat]: name } });
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900">
        Which security tools do you have?
      </h2>
      <p className="mt-1 text-sm text-gray-500">
        Enable each category you have deployed and optionally name the product.
      </p>
      <div className="mt-6 space-y-3">
        {TOOL_CATEGORIES.map((cat) => {
          const enabled = hasCategory(cat.value);
          return (
            <div
              key={cat.value}
              className={`rounded-lg border-2 p-4 transition-all ${
                enabled ? "border-brand-300 bg-brand-50" : "border-gray-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium ${enabled ? "text-brand-800" : "text-gray-700"}`}>
                  {cat.label}
                </span>
                <button
                  type="button"
                  onClick={() => toggleCategory(cat.value)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${
                    enabled ? "bg-brand-600" : "bg-gray-200"
                  }`}
                  aria-pressed={enabled}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition-transform ${
                      enabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
              {enabled && (
                <input
                  type="text"
                  placeholder={`e.g. CrowdStrike Falcon, Microsoft Defender…`}
                  value={formData.tools[cat.value] ?? ""}
                  onChange={(e) => setToolName(cat.value, e.target.value)}
                  className="mt-3 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              )}
            </div>
          );
        })}
      </div>
      {Object.keys(formData.tools).length === 0 && (
        <p className="mt-4 text-sm text-gray-400">
          No tools selected. You can still get recommendations based on data sources.
        </p>
      )}
    </div>
  );
}
