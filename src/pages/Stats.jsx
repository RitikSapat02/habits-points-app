import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import StatsCard from "../componenets/StatsCard";

export default function Stats() {
  const { state } = useContext(AppContext);

  const totalHabits = state.habits.length;
  const goodHabits = state.habits.filter(h => h.type === "good").length;
  const badHabits = state.habits.filter(h => h.type === "bad").length;

  const totalStreaks = state.habits.reduce(
    (sum, h) => sum + (h.streak || 0),
    0
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatsCard
        title="Total Habits"
        value={totalHabits}
        color="text-blue-600"
      />
      <StatsCard
        title="Good Habits"
        value={goodHabits}
        color="text-green-600"
      />
      <StatsCard
        title="Bad Habits"
        value={badHabits}
        color="text-red-600"
      />
      <StatsCard
        title="Total Points"
        value={state.points}
        color="text-purple-600"
      />
      <StatsCard
        title="Total Streaks 🔥"
        value={totalStreaks}
        color="text-orange-600"
      />
    </div>
  );
}
