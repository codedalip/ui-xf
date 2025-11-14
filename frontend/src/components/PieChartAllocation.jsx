// frontend/src/components/PieChartAllocation.jsx
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function PieChartAllocation({ allocation = { equity: 70, bonds: 30 } }) {
  const data = [
    { name: "Equity", value: allocation.equity },
    { name: "Bonds", value: allocation.bonds },
  ];

  const COLORS = ["#06B6D4", "#8B5CF6"];

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={40}
          outerRadius={60}
          paddingAngle={2}
          startAngle={90}
          endAngle={-270}
        >
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}
