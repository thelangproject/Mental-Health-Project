"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const topicInterest = [
  { topic: "Academic Pressure", value: 78 },
  { topic: "Sleep", value: 64 },
  { topic: "Anxiety", value: 61 },
  { topic: "Time Management", value: 53 },
  { topic: "Loneliness", value: 42 },
];

const supportPreference = [
  { name: "Talk to a counselor", value: 34 },
  { name: "Self-guided resources", value: 29 },
  { name: "Peer support", value: 22 },
  { name: "Not sure yet", value: 15 },
];

const palette = ["#4f7f9e", "#6f8f6c", "#a9c7d8", "#d9c9a8"];

export function TopicInterestChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={topicInterest} layout="vertical" margin={{ left: 24 }}>
        <CartesianGrid horizontal={false} stroke="var(--color-blue-mist)" />
        <XAxis
          type="number"
          domain={[0, 100]}
          tick={{ fill: "var(--color-ink-soft)", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          dataKey="topic"
          type="category"
          width={130}
          tick={{ fill: "var(--color-ink)", fontSize: 13 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          cursor={{ fill: "var(--color-blue-mist)" }}
          contentStyle={{
            borderRadius: 16,
            border: "1px solid var(--color-blue-mist)",
            fontSize: 13,
          }}
        />
        <Bar dataKey="value" fill="#4f7f9e" radius={[0, 8, 8, 0]} barSize={22} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function SupportPreferenceChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={supportPreference}
          dataKey="value"
          nameKey="name"
          innerRadius={70}
          outerRadius={110}
          paddingAngle={3}
        >
          {supportPreference.map((entry, index) => (
            <Cell key={entry.name} fill={palette[index % palette.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            borderRadius: 16,
            border: "1px solid var(--color-blue-mist)",
            fontSize: 13,
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function ChartLegend() {
  return (
    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-ink-soft sm:grid-cols-4">
      {supportPreference.map((item, i) => (
        <li key={item.name} className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: palette[i % palette.length] }}
          />
          {item.name}
        </li>
      ))}
    </ul>
  );
}
