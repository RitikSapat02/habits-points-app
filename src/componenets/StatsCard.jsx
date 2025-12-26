export default function StatsCard({ title, value, color }) {
    return (
      <div className="bg-white p-4 rounded shadow flex flex-col gap-1">
        <span className="text-sm text-gray-500">{title}</span>
        <span
          className={`text-2xl font-bold ${color}`}
        >
          {value}
        </span>
      </div>
    );
  }
  