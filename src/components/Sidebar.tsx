import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: "📊" },
  { to: "/users", label: "Users", icon: "👥" },
  { to: "/live", label: "Live Monitoring", icon: "🟢" },
  { to: "/activity", label: "Activity Logs", icon: "🕘" },
  { to: "/reports", label: "Reports", icon: "📄" },
  { to: "/analytics", label: "Analytics", icon: "📈" },
  { to: "/settings", label: "Settings", icon: "⚙️" },
  { to: "/profile", label: "Profile", icon: "🙍" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 shrink-0 h-screen sticky top-0 glass border-r border-white/5 flex flex-col">
      <div className="px-6 py-5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent2" />
        <span className="font-semibold tracking-tight text-lg">TrackHub</span>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                isActive ? "bg-accent/20 text-white border border-accent/40" : "text-muted hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="text-sm text-white mb-1">{user?.fullName}</div>
        <div className="text-xs text-muted mb-3">{user?.role}</div>
        <button
          onClick={logout}
          className="w-full text-sm py-2 rounded-lg bg-white/5 hover:bg-white/10 transition"
        >
          Log out
        </button>
      </div>
    </aside>
  );
}
