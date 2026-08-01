import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err: any) {
      setError(err?.response?.data?.error || "Invalid email or password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 w-full max-w-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent to-accent2" />
          <span className="text-xl font-semibold">TrackHub</span>
        </div>
        <h1 className="text-lg font-medium mb-1">Admin sign in</h1>
        <p className="text-sm text-muted mb-6">Monitor activity across your organization.</p>

        <label className="text-xs text-muted">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mt-1 mb-4 px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm outline-none focus:border-accent"
          placeholder="you@company.com"
          required
        />

        <label className="text-xs text-muted">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mt-1 mb-4 px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm outline-none focus:border-accent"
          placeholder="••••••••"
          required
        />

        {error && <div className="text-sm text-red-400 mb-3">{error}</div>}

        <button
          type="submit"
          disabled={busy}
          className="w-full py-2.5 rounded-lg bg-accent hover:bg-accent/90 transition font-medium text-sm disabled:opacity-60"
        >
          {busy ? "Signing in..." : "Sign in"}
        </button>

        <p className="text-xs text-muted text-center mt-4">
          Setting up TrackHub for the first time?{" "}
          <Link to="/register" className="text-accent hover:underline">
            Create admin account
          </Link>
        </p>
      </form>
    </div>
  );
}
