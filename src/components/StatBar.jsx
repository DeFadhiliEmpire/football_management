// StatBar.jsx

const StatBar = ({ label, value, color }) => {
  const pct = Math.max(0, Math.min(100, value ?? 0));
  return (
    <div className="flex items-center gap-2 mb-1">
      <span className="text-[10px] font-bold text-gray-400 w-7">{label}</span>
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className="text-[10px] font-bold text-gray-500 w-5 text-right">
        {value ?? "—"}
      </span>
    </div>
  );
};

export default StatBar;
