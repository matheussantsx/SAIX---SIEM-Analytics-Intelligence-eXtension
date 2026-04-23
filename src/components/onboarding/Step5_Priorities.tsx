"use client";

import { RISK_PRIORITIES } from "@/lib/constants";
import type { OnboardingFormData } from "@/lib/types";

interface Props {
  formData: OnboardingFormData;
  setFormData: (data: OnboardingFormData) => void;
}

export function Step5_Priorities({ formData, setFormData }: Props) {
  const selected = formData.priorities;

  const toggle = (value: string) => {
    const updated = selected.includes(value)
      ? selected.filter((p) => p !== value)
      : [...selected, value];
    setFormData({ ...formData, priorities: updated });
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const updated = [...selected];
    [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
    setFormData({ ...formData, priorities: updated });
  };

  const moveDown = (index: number) => {
    if (index === selected.length - 1) return;
    const updated = [...selected];
    [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
    setFormData({ ...formData, priorities: updated });
  };

  const labelFor = (value: string) =>
    RISK_PRIORITIES.find((p) => p.value === value)?.label ?? value;

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900">
        What are your top risk priorities?
      </h2>
      <p className="mt-1 text-sm text-gray-500">
        Select the threat scenarios most relevant to your environment. Use the arrows to rank them.
      </p>

      <div className="mt-6 space-y-2">
        {RISK_PRIORITIES.map((priority) => {
          const isSelected = selected.includes(priority.value);
          return (
            <button
              key={priority.value}
              type="button"
              onClick={() => toggle(priority.value)}
              className={`flex w-full items-start gap-3 rounded-lg border-2 px-4 py-3 text-left transition-all ${
                isSelected
                  ? "border-brand-600 bg-brand-50"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              <span
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                  isSelected ? "border-brand-600 bg-brand-600" : "border-gray-300 bg-white"
                }`}
              >
                {isSelected && (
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
              <div>
                <p className={`text-sm font-medium ${isSelected ? "text-brand-800" : "text-gray-800"}`}>
                  {priority.label}
                </p>
                <p className="text-xs text-gray-500">{priority.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      {selected.length > 0 && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-medium text-gray-700">
            Priority ranking (drag to reorder):
          </p>
          <div className="space-y-1">
            {selected.map((val, index) => (
              <div
                key={val}
                className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-2.5"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <span className="flex-1 text-sm font-medium text-gray-800">
                  {labelFor(val)}
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => moveUp(index)}
                    disabled={index === 0}
                    className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 disabled:opacity-30"
                    aria-label="Move up"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
                      <path d="M8 4l-4 4h8l-4-4z" fill="currentColor" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => moveDown(index)}
                    disabled={index === selected.length - 1}
                    className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 disabled:opacity-30"
                    aria-label="Move down"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
                      <path d="M8 12l4-4H4l4 4z" fill="currentColor" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selected.length === 0 && (
        <p className="mt-4 text-sm text-amber-600">
          Select at least one risk priority to continue.
        </p>
      )}
    </div>
  );
}
