import { useState } from "react";
import { API_BASE_URL } from "../services/api";

export default function Settings() {
  const [serverUrl, setServerUrl] = useState(API_BASE_URL);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    localStorage.setItem("trackhub_server_url_override", serverUrl);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <div className="space-y-5 max-w-xl">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-muted text-sm">Configure server connection and tracking preferences.</p>
      </div>

      <div className="glass rounded-2xl p-6 space-y-4">
        <div>
          <label className="text-xs text-muted">Backend Server URL</label>
          <input
            value={serverUrl}
            onChange={(e) => setServerUrl(e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm"
          />
        </div>

        <button onClick={handleSave} className="px-4 py-2 rounded-lg bg-accent text-sm font-medium">
          Save settings
        </button>
        {saved && <span className="text-emerald-400 text-sm ml-3">Saved</span>}
      </div>

      <div className="glass rounded-2xl p-6">
        <h2 className="text-sm font-medium mb-2">Role Management</h2>
        <p className="text-sm text-muted">
          Roles (Admin, Manager, Employee) are managed from the Users page. Admins have full access;
          Managers can view dashboards and reports; Employees can only see their own activity via the extension popup.
        </p>
      </div>
    </div>
  );
}
