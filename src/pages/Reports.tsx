import { useEffect, useState } from "react";
import { API_BASE_URL } from "../services/api";
import { api } from "../services/api";
import type { AppUser } from "../types";

export default function Reports() {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<number | null>(null);

  useEffect(() => {
    api.get<AppUser[]>("/api/users").then(({ data }) => {
      setUsers(data);
      if (data.length > 0) setSelectedUser(data[0].id);
    });
  }, []);

  function downloadUrl(format: "csv" | "excel" | "pdf") {
    const token = localStorage.getItem("trackhub_access_token");
    const url = `${API_BASE_URL}/api/reports/${format}?userId=${selectedUser}&limit=500`;
    fetch(url, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => res.blob())
      .then((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `activity-report.${format === "excel" ? "xlsx" : format}`;
        link.click();
      });
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold">Reports</h1>
        <p className="text-muted text-sm">Export activity history for audits, payroll, or reviews.</p>
      </div>

      <div className="glass rounded-2xl p-6 max-w-md space-y-4">
        <div>
          <label className="text-xs text-muted">User</label>
          <select
            value={selectedUser ?? ""}
            onChange={(e) => setSelectedUser(Number(e.target.value))}
            className="w-full mt-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm"
          >
            {users.map((u) => (
              <option key={u.id} value={u.id}>{u.fullName}</option>
            ))}
          </select>
        </div>

        <div className="flex gap-3">
          <button onClick={() => downloadUrl("csv")} className="flex-1 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm">
            Export CSV
          </button>
          <button onClick={() => downloadUrl("excel")} className="flex-1 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm">
            Export Excel
          </button>
          <button onClick={() => downloadUrl("pdf")} className="flex-1 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm">
            Export PDF
          </button>
        </div>
      </div>
    </div>
  );
}
