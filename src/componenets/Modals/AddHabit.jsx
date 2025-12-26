import { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";

export default function AddHabit() {
  const { dispatch } = useContext(AppContext);

  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState("daily");
  const [points, setPoints] = useState(10);
  const [icon, setIcon] = useState("🔥");
  const [type, setType] = useState("good"); // good | bad
  const [allowMultiple, setAllowMultiple] = useState(false);

  const icons = ["🔥", "💪", "📚", "🧘", "💧", "🚭", "🍔"];

  function submit(e) {
    e.preventDefault();
    if (!name) return;

    dispatch({
      type: "ADD_HABIT",
      payload: {
        id: Date.now(),
        name,
        frequency,
        points: type === "bad" ? -Math.abs(points) : Math.abs(points),
        icon,
        type,
        allowMultiple,
        streak: 0,
        lastCompleted: null,
        dailyCount: 0,
      }
      
    });

    // reset form
    setName("");
    setPoints(10);
    setFrequency("daily");
    setIcon("🔥");
    setType("good");
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      {/* Habit Name */}
      <input
        className="border p-2 w-full rounded"
        placeholder="Habit name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* Frequency */}
      <select
        className="border p-2 w-full rounded"
        value={frequency}
        onChange={(e) => setFrequency(e.target.value)}
      >
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
        <option value="monthly">Monthly</option>
        <option value="once">One time</option>
      </select>

      {/* Points */}
      <input
        type="number"
        className="border p-2 w-full rounded"
        value={points}
        onChange={(e) => setPoints(e.target.value)}
        min="1"
      />

      {/* Good / Bad Toggle */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setType("good")}
          className={`flex-1 p-2 rounded font-medium ${
            type === "good" ? "bg-green-500 text-white" : "bg-gray-200"
          }`}
        >
          ✅ Good Habit
        </button>

        <button
          type="button"
          onClick={() => setType("bad")}
          className={`flex-1 p-2 rounded font-medium ${
            type === "bad" ? "bg-red-500 text-white" : "bg-gray-200"
          }`}
        >
          ❌ Bad Habit
        </button>
      </div>

      {/* Icon Picker */}
      <div className="flex gap-2 flex-wrap">
        {icons.map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIcon(i)}
            className={`p-2 rounded text-lg ${
              icon === i ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            {i}
          </button>
        ))}
      </div>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={allowMultiple}
          onChange={(e) => setAllowMultiple(e.target.checked)}
        />
        Allow multiple times per day
      </label>

      {/* Submit */}
      <button className="w-full bg-blue-600 text-white px-4 py-2 rounded">
        Add Habit
      </button>
    </form>
  );
}
