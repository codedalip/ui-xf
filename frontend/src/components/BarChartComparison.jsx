// frontend/src/components/BarChartComparison.jsx
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function BarChartComparison({ optimized, bank }) {
  const data = [
    { name: "Optimized", value: optimized },
    { name: "Bank FD", value: bank },
  ];

  const maxValue = Math.max(optimized, bank);
  const yMax = Math.ceil(maxValue * 1.2); // add 20% padding

  return (
    <div className="w-full h-[260px]">
      <ResponsiveContainer>
        <BarChart data={data} barSize={60}>
          <XAxis dataKey="name" stroke="#94a3b8" />

          <YAxis
            stroke="#94a3b8"
            domain={[0, yMax]}
            tickFormatter={(v) =>
              v >= 10000000
                ? `${(v / 10000000).toFixed(1)} Cr`
                : v >= 100000
                ? `${(v / 100000).toFixed(1)} L`
                : v.toLocaleString()
            }
          />

          <Tooltip
            formatter={(v) => `₹${v.toLocaleString()}`}
            labelFormatter={(l) => `${l} Return`}
          />

          <Legend />

          <defs>
            <linearGradient id="gradBar" x1="0" x2="1">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>

          <Bar dataKey="value" fill="url(#gradBar)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
