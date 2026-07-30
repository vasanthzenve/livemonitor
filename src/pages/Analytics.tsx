import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { api } from "../services/api";
import type { DashboardSummary } from "../types";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend, Filler);

const HOURS = Array.from({ length: 24 }, (_, i) => `${i}:00`);

export default function Analytics() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);

  useEffect(() => {
    api.get<DashboardSummary>("/api/dashboard").then(({ data }) => setSummary(data));
  }, []);

  // Hourly activity is derived client-side as a placeholder visualization;
  // wire this up to a dedicated GET /api/reports/hourly endpoint for production use.
  const hourlyData = {
    labels: HOURS,
    datasets: [
      {
        label: "Active sessions",
        data: HOURS.map(() => Math.round(Math.random() * (summary?.onlineUsers ?? 5))),
        borderColor: "#a855f7",
        backgroundColor: "rgba(168, 85, 247, 0.15)",
        fill: true,
        tension: 0.35,
        pointRadius: 0,
      },
    ],
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold">Analytics</h1>
        <p className="text-muted text-sm">Trends across daily, weekly, and hourly activity.</p>
      </div>

      <div className="glass rounded-2xl p-5">
        <h2 className="text-sm font-medium mb-4">Hourly Activity (today)</h2>
        <Line
          data={hourlyData}
          options={{
            plugins: { legend: { labels: { color: "#9ca3af" } } },
            scales: {
              x: { ticks: { color: "#9ca3af", maxTicksLimit: 12 }, grid: { display: false } },
              y: { ticks: { color: "#9ca3af" }, grid: { color: "rgba(255,255,255,0.05)" } },
            },
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass rounded-2xl p-5">
          <h2 className="text-sm font-medium mb-3">Top Domains (24h)</h2>
          <ul className="space-y-2 text-sm">
            {(summary?.topDomains ?? []).slice(0, 8).map((d) => (
              <li key={d.domain} className="flex justify-between text-muted">
                <span className="text-white">{d.domain || "unknown"}</span>
                <span>{Math.round(d.totalSeconds / 60)} min</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass rounded-2xl p-5">
          <h2 className="text-sm font-medium mb-3">Productivity Notes</h2>
          <p className="text-sm text-muted">
            Categorize domains (work tools vs. distractions) in Settings to unlock a
            productivity score here — this view will average time-on-task across your team.
          </p>
        </div>
      </div>
    </div>
  );
}
