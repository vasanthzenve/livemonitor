import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="space-y-5 max-w-xl">
      <div>
        <h1 className="text-2xl font-semibold">Profile</h1>
        <p className="text-muted text-sm">Your account details.</p>
      </div>

      <div className="glass rounded-2xl p-6 space-y-3">
        <div>
          <div className="text-xs text-muted">Full name</div>
          <div className="text-sm">{user?.fullName}</div>
        </div>
        <div>
          <div className="text-xs text-muted">Role</div>
          <div className="text-sm">{user?.role}</div>
        </div>
        <div>
          <div className="text-xs text-muted">User ID</div>
          <div className="text-sm">{user?.userId}</div>
        </div>
      </div>
    </div>
  );
}
