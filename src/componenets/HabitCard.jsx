import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { getToday, isSameDay, daysBetween } from "../utils/dateUtils";
import EditHabit from "./EditHabit";

export default function HabitCard({ habit }) {
  const { dispatch } = useContext(AppContext);
  const [editing, setEditing] = useState(false);

  const today = getToday();
  const completedToday =
    !habit.allowMultiple &&
    habit.lastCompleted &&
    isSameDay(habit.lastCompleted, today);

  const isBad = habit.type === "bad";

  function completeHabit() {
    if (!habit.allowMultiple && completedToday) return;
    if (editing) return;

    let newStreak = habit.streak || 0;
    let newLastCompleted = habit.lastCompleted;

    // Update streak only once per day
    if (!habit.lastCompleted || !isSameDay(habit.lastCompleted, today)) {
      if (!habit.lastCompleted) {
        newStreak = 1;
      } else {
        const gap = daysBetween(habit.lastCompleted, today);

        if (habit.frequency === "daily") {
          newStreak = gap === 1 ? newStreak + 1 : 1;
        }

        if (habit.frequency === "weekly") {
          newStreak = gap >= 7 && gap <= 8 ? newStreak + 1 : 1;
        }

        if (habit.frequency === "monthly") {
          const last = new Date(habit.lastCompleted);
          const now = new Date(today);

          newStreak =
            last.getMonth() !== now.getMonth() ||
            last.getFullYear() !== now.getFullYear()
              ? newStreak + 1
              : 1;
        }
      }

      newLastCompleted = today;
    }

    dispatch({
      type: "COMPLETE_HABIT",
      payload: {
        id: habit.id,
        points: habit.points,
        streak: newStreak,
        lastCompleted: newLastCompleted,
        dailyCount: (habit.dailyCount || 0) + 1,
      },
    });
  }

  return (
    <div className="flex justify-between items-start p-3 border rounded bg-white">
      <div className="flex-1">
        <div
          className={`font-semibold ${
            isBad ? "text-red-600" : "text-green-600"
          }`}
        >
          {habit.icon} {habit.name}
        </div>

        <div className="text-sm text-gray-500">
          {habit.frequency} • 🔥 {habit.streak || 0}
        </div>

        {habit.allowMultiple && (
          <div className="text-xs text-gray-500">
            Today: {habit.dailyCount || 0} times
          </div>
        )}

        {editing && (
          <EditHabit habit={habit} onClose={() => setEditing(false)} />
        )}
      </div>

      <div className="flex gap-2 ml-3">
        {!editing && (
          <button
            onClick={completeHabit}
            disabled={completedToday}
            className={`px-3 py-1 rounded text-white disabled:bg-gray-300 ${
              isBad ? "bg-red-500" : "bg-green-500"
            }`}
          >
            {habit.points > 0 ? "+" : ""}
            {habit.points}
          </button>
        )}

        <button
          onClick={() =>
            dispatch({
              type: "DELETE_HABIT",
              payload: habit.id,
            })
          }
          className="px-2 py-1 rounded bg-gray-400 text-white"
        >
          🗑
        </button>

        <button
          onClick={() => setEditing(true)}
          className="px-2 py-1 rounded bg-yellow-400 text-white"
        >
          ✏️
        </button>
      </div>
    </div>
  );
}
