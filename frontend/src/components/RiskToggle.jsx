// frontend/src/components/RiskToggle.jsx
import React from "react";

/**
 * Simple segmented control that maps 3 presets:
 * Low -> 3, Medium -> 5, High -> 8
 */
export default function RiskToggle({ value = 5, onChange, loading }) {
  const presets = [
    { label: "Low", value: 3 },
    { label: "Medium", value: 5 },
    { label: "High", value: 8 },
  ];

  return (
    <div className="inline-flex items-center space-x-2">
      {presets.map((p) => (
        <button
          key={p.value}
          onClick={() => !loading && onChange(p.value)}
          className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
            value === p.value
              ? "bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6] text-black"
              : "bg-transparent border border-white/10 text-white/80 hover:bg-white/5"
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
