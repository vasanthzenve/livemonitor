import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { api } from "../services/api";
import type { AppUser, CreateUserResponse, Role } from "../types";

export default function Users() {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [createdResult, setCreatedResult] = useState<CreateUserResponse | null>(null);

  async function load() {
    setLoading(true);
    const { data } = await api.get<AppUser[]>("/api/users");
    setUsers(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleActive(user: AppUser) {
    await api.put(`/api/users/${user.id}/status`, null, { params: { active: !user.active } });
    load();
  }

  function handleCreated(result: CreateUserResponse) {
    setShowAddModal(false);
    setCreatedResult(result);
    load();
  }

  const filtered = users.filter(
    (u) =>
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Users</h1>
          <p className="text-muted text-sm">Manage accounts, roles, and access.</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email…"
            className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm outline-none focus:border-accent w-64"
          />
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 rounded-lg bg-accent text-sm font-medium hover:opacity-90 transition whitespace-nowrap"
          >
            + Add Employee
          </button>
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted border-b border-white/5">
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Role</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="px-5 py-4 text-muted" colSpan={5}>Loading…</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td className="px-5 py-4 text-muted" colSpan={5}>No users found.</td></tr>
            ) : (
              filtered.map((u) => (
                <tr key={u.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03]">
                  <td className="px-5 py-3">{u.fullName}</td>
                  <td className="px-5 py-3 text-muted">{u.email}</td>
                  <td className="px-5 py-3">
                    <span className="px-2 py-0.5 rounded-full text-xs bg-accent/20 border border-accent/30">
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${u.active ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                      {u.active ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => toggleActive(u)}
                      className="text-xs px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition"
                    >
                      {u.active ? "Disable" : "Enable"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showAddModal && (
        <AddEmployeeModal onClose={() => setShowAddModal(false)} onCreated={handleCreated} />
      )}

      {createdResult && (
        <TrackingTokenModal result={createdResult} onClose={() => setCreatedResult(null)} />
      )}
    </div>
  );
}

function AddEmployeeModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (result: CreateUserResponse) => void;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("EMPLOYEE");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post<CreateUserResponse>("/api/users", {
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        role,
      });
      onCreated(data);
    } catch (err: any) {
      setError(err.response?.data?.message || err.response?.data?.error || "Could not create the account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="glass rounded-2xl w-full max-w-md p-6 space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Add Employee</h2>
          <p className="text-muted text-sm">
            Creates the account and generates a tracking token in one step.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-muted block mb-1">Full name</label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm outline-none focus:border-accent"
              placeholder="Jane Doe"
            />
          </div>
          <div>
            <label className="text-xs text-muted block mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm outline-none focus:border-accent"
              placeholder="jane@company.com"
            />
          </div>
          <div>
            <label className="text-xs text-muted block mb-1">Temporary password</label>
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm outline-none focus:border-accent"
              placeholder="At least 8 characters"
            />
          </div>
          <div>
            <label className="text-xs text-muted block mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm outline-none focus:border-accent"
            >
              <option value="EMPLOYEE">Employee</option>
              <option value="MANAGER">Manager</option>
              <option value="HR">HR</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm bg-white/5 hover:bg-white/10 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-lg text-sm bg-accent font-medium hover:opacity-90 transition disabled:opacity-50"
            >
              {submitting ? "Creating…" : "Create account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function TrackingTokenModal({
  result,
  onClose,
}: {
  result: CreateUserResponse;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  async function copyToken() {
    await navigator.clipboard.writeText(result.trackingToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="glass rounded-2xl w-full max-w-lg p-6 space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Employee account created</h2>
          <p className="text-muted text-sm">
            {result.fullName} ({result.email}) can now sign in. Copy the tracking token below and
            send it to them to paste into the extension's Settings page — it won't be shown again.
          </p>
        </div>

        <div>
          <label className="text-xs text-muted block mb-1">Tracking token</label>
          <div className="flex items-center gap-2">
            <code className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs break-all">
              {result.trackingToken}
            </code>
            <button
              onClick={copyToken}
              className="px-3 py-2 rounded-lg text-xs bg-accent font-medium hover:opacity-90 transition whitespace-nowrap"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <p className="text-muted text-xs mt-1">
            Expires {new Date(result.trackingTokenExpiresAt).toLocaleDateString()}
          </p>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm bg-white/5 hover:bg-white/10 transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
