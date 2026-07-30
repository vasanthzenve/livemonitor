import { useEffect, useRef, useState } from "react";
import { Client } from "@stomp/stompjs";
import { api, API_BASE_URL } from "../services/api";
import type { LiveUserStatus } from "../types";

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s}s`;
}

export default function LiveMonitoring() {
  const [liveUsers, setLiveUsers] = useState<LiveUserStatus[]>([]);
  const clientRef = useRef<Client | null>(null);

  async function pollOnce() {
    const { data } = await api.get<LiveUserStatus[]>("/api/live");
    setLiveUsers(data);
  }

  useEffect(() => {
    pollOnce();
    const pollInterval = setInterval(pollOnce, 10000);

    // Live push updates via STOMP over WebSocket; falls back gracefully to polling if unavailable.
    const client = new Client({
      brokerURL: API_BASE_URL.replace(/^http/, "ws") + "/ws/live",
      reconnectDelay: 5000,
      onConnect: () => {
        client.subscribe("/topic/live-activity", () => {
          pollOnce();
        });
      },
    });
    client.activate();
    clientRef.current = client;

    return () => {
      clearInterval(pollInterval);
      client.deactivate();
    };
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold">Live Monitoring</h1>
        <p className="text-muted text-sm">Real-time view of what your team is browsing right now.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {liveUsers.length === 0 && (
          <div className="glass rounded-2xl p-5 text-muted text-sm col-span-full">
            No one is currently online.
          </div>
        )}
        {liveUsers.map((u) => (
          <div key={`${u.userId}-${u.currentUrl}`} className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium">{u.userName}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  u.status === "ONLINE" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                }`}
              >
                {u.status}
              </span>
            </div>
            <div className="text-sm text-white truncate">{u.currentWebsite || "—"}</div>
            <div className="text-xs text-muted truncate mb-3">{u.currentUrl}</div>
            <div className="flex justify-between text-xs text-muted">
              <span>{formatDuration(u.durationSeconds || 0)}</span>
              <span>{u.browser} · {u.operatingSystem}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
