import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { AppUser, WebsiteActivityRow } from "../types";

export default function ActivityLogs() {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<number | null>(null);
  const [rows, setRows] = useState<WebsiteActivityRow[]>([]);
  const [page, setPage] = useState(0);
  const [dateFilter, setDateFilter] = useState("");
  const pageSize = 20;

  useEffect(() => {
    api.get<AppUser[]>("/api/users").then(({ data }) => {
      setUsers(data);
      if (data.length > 0) setSelectedUser(data[0].id);
    });
  }, []);

  useEffect(() => {
    if (selectedUser == null) return;
    api
      .get(`/api/users/${selectedUser}/activity`, { params: { page, size: pageSize, date: dateFilter || undefined } })
      .then(({ data }) => setRows(data.content ?? data))
      .catch(() => setRows([]));
  }, [selectedUser, page, dateFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Activity Logs</h1>
          <p className="text-muted text-sm">Per-user browsing history with search, filter, and pagination.</p>
        </div>
        <div className="flex gap-3">
          <select
            value={selectedUser ?? ""}
            onChange={(e) => setSelectedUser(Number(e.target.value))}
            className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm"
          >
            {users.map((u) => (
              <option key={u.id} value={u.id}>{u.fullName}</option>
            ))}
          </select>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm"
          />
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted border-b border-white/5">
              <th className="px-5 py-3 font-medium">Website</th>
              <th className="px-5 py-3 font-medium">Domain</th>
              <th className="px-5 py-3 font-medium">Opened</th>
              <th className="px-5 py-3 font-medium">Closed</th>
              <th className="px-5 py-3 font-medium">Duration</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td className="px-5 py-4 text-muted" colSpan={5}>No activity found for this selection.</td></tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03]">
                  <td className="px-5 py-3 truncate max-w-xs">{r.websiteTitle}</td>
                  <td className="px-5 py-3 text-muted">{r.domain}</td>
                  <td className="px-5 py-3 text-muted">{new Date(r.timeOpened).toLocaleString()}</td>
                  <td className="px-5 py-3 text-muted">{r.timeClosed ? new Date(r.timeClosed).toLocaleString() : "—"}</td>
                  <td className="px-5 py-3">{Math.round(r.durationSeconds / 60)}m {r.durationSeconds % 60}s</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end gap-2">
        <button
          disabled={page === 0}
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          className="px-3 py-1.5 text-sm rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-40"
        >
          Previous
        </button>
        <button
          onClick={() => setPage((p) => p + 1)}
          className="px-3 py-1.5 text-sm rounded-lg bg-white/5 hover:bg-white/10"
        >
          Next
        </button>
      </div>
    </div>
  );
}
