// frontend/src/components/ChartComponent.jsx
import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// Proper Indian number formatting
const formatINR = (value) => {
  return new Intl.NumberFormat("en-IN").format(Math.round(value));
};

export default function ChartComponent({ years, median, p10, p90, bank }) {
  // Build chart data
  const data = years.map((y, i) => ({
    year: y,
    median: median[i],
    p10: p10[i],
    p90: p90[i],
    bank: bank ? bank[i] : null,
  }));

  return (
    <div className="w-full min-w-[720px] h-[380px]">
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="gradLine" x1="0" x2="1">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.9} />
            </linearGradient>

            <linearGradient id="band" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.12} />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.06} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke="rgba(255,255,255,0.03)" />

          <XAxis dataKey="year" stroke="#94a3b8" />

          {/* FIXED Y-AXIS */}
          <YAxis
            stroke="#94a3b8"
            tickFormatter={formatINR}
            width={75}
          />

          <Tooltip
            formatter={(value) =>
              new Intl.NumberFormat("en-IN").format(Math.round(value))
            }
          />

          {/* Band area */}
          <Area type="monotone" dataKey="p90" stroke="none" fill="url(#band)" />
          <Area type="monotone" dataKey="p10" stroke="none" fill="transparent" />

          {/* Median line */}
          <Area
            type="monotone"
            dataKey="median"
            stroke="url(#gradLine)"
            strokeWidth={3}
            fill="none"
            dot={false}
          />

          {/* Bank line */}
          {bank && (
            <Area
              type="monotone"
              dataKey="bank"
              stroke="#FFD700"
              strokeWidth={2}
              fill="none"
              dot={false}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
