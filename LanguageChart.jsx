import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

// ─────────────────────────────────────────────
// WHY RECHARTS?
//
// Building a pie chart from scratch = hundreds of
// lines of SVG math. Recharts gives us a ready-made,
// accessible, responsive chart in ~10 lines.
//
// WHY not Chart.js? Recharts is built FOR React —
// it works with React state and re-renders naturally.
// Chart.js is imperative (you control the canvas manually),
// which fights against React's declarative model.
// ─────────────────────────────────────────────

// Colors for each language slice
const COLORS = ["#378ADD", "#EF9F27", "#7F77DD", "#1D9E75", "#D85A30", "#D4537E"];

export default function LanguageChart({ repos }) {
  // Step 1: Count bytes per language across all repos
  const langMap = {};
  repos.forEach((repo) => {
    if (repo.language) {
      // If language already exists, add to it; else start at 0
      langMap[repo.language] = (langMap[repo.language] || 0) + 1;
    }
  });

  // Step 2: Convert object → array & sort by count (biggest first)
  // WHY sort? Pie chart looks cleaner with biggest slices first
  const data = Object.entries(langMap)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6); // Show top 6 only — too many slices = unreadable

  if (data.length === 0) return <p>No language data available.</p>;

  return (
    <div className="chart-panel">
      <h3 className="panel-title">Languages Used</h3>
      {/*
        WHY ResponsiveContainer?
        Makes the chart resize with the screen.
        Without it, chart would be a fixed pixel size.
      */}
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}  // WHY innerRadius? Makes it a donut chart — easier to read than full pie
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          {/* Tooltip = the popup that shows on hover */}
          <Tooltip formatter={(value) => [`${value} repos`, ""]} />
          {/* Legend = the colored labels below the chart */}
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
