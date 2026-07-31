import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import { api } from "../services/api";
import StatCard from "../components/StatCard";
import type { DashboardSummary } from "../types";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function Dashboard() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    const { data } = await api.get<DashboardSummary>("/api/dashboard");
    setSummary(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
    const interval = setInterval(load, 15000);
    return () => clearInterval(interval);
  }, []);

  const topDomains = summary?.topDomains ?? [];

  const barData = {
    labels: topDomains.map((d) => d.domain || "unknown"),
    datasets: [
      {
        label: "Time spent (min)",
        data: topDomains.map((d) => Math.round(d.totalSeconds / 60)),
        backgroundColor: "rgba(99, 102, 241, 0.7)",
        borderRadius: 6,
      },
    ],
  };

  const doughnutData = {
    labels: ["Online", "Offline"],
    datasets: [
      {
        data: [summary?.onlineUsers ?? 0, Math.max((summary?.totalUsers ?? 0) - (summary?.onlineUsers ?? 0), 0)],
        backgroundColor: ["#22c55e", "#374151"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-muted text-sm">Live overview of organization-wide browsing activity.</p>
      </div>

      {loading ? (
        <div className="text-muted text-sm">Loading dashboard…</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Users" value={summary?.totalUsers ?? 0} accent="indigo" />
            <StatCard label="Online Users" value={summary?.onlineUsers ?? 0} accent="green" />
            <StatCard label="Active Today" value={summary?.activeUsersToday ?? 0} accent="purple" />
            <StatCard label="Tracked Domains (24h)" value={topDomains.length} accent="amber" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="glass rounded-2xl p-5 lg:col-span-2">
              <h2 className="text-sm font-medium mb-4">Top Websites (last 24h)</h2>
              {topDomains.length > 0 ? (
                <Bar
                  data={barData}
                  options={{
                    responsive: true,
                    plugins: { legend: { display: false } },
                    scales: {
                      x: { ticks: { color: "#9ca3af" }, grid: { display: false } },
                      y: { ticks: { color: "#9ca3af" }, grid: { color: "rgba(255,255,255,0.05)" } },
                    },
                  }}
                />
              ) : (
                <div className="text-sm text-muted">No activity recorded yet.</div>
              )}
            </div>

            <div className="glass rounded-2xl p-5">
              <h2 className="text-sm font-medium mb-4">Users Online</h2>
              <Doughnut data={doughnutData} options={{ plugins: { legend: { labels: { color: "#9ca3af" } } } }} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
