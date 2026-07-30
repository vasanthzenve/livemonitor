interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  accent?: "indigo" | "green" | "purple" | "amber";
}

const accentMap = {
  indigo: "from-indigo-500/30 to-indigo-500/0",
  green: "from-emerald-500/30 to-emerald-500/0",
  purple: "from-purple-500/30 to-purple-500/0",
  amber: "from-amber-500/30 to-amber-500/0",
};

export default function StatCard({ label, value, hint, accent = "indigo" }: StatCardProps) {
  return (
    <div className={`glass rounded-2xl p-5 bg-gradient-to-br ${accentMap[accent]}`}>
      <div className="text-xs text-muted uppercase tracking-wide mb-2">{label}</div>
      <div className="text-3xl font-semibold text-white">{value}</div>
      {hint && <div className="text-xs text-muted mt-1">{hint}</div>}
    </div>
  );
}
