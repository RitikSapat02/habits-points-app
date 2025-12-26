import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function EditHabit({ habit, onClose }) {
  const { dispatch } = useContext(AppContext);
  const [name, setName] = useState(habit.name);
  const [points, setPoints] = useState(Math.abs(habit.points));

  function save() {
    dispatch({
      type: "EDIT_HABIT",
      payload: {
        id: habit.id,
        data: {
          name,
          points:
            habit.type === "bad"
              ? -Math.abs(points)
              : Math.abs(points),
        },
      },
    });

    onClose();
  }

  return (
    <div className="flex gap-2 mt-2">
      <input
        className="border p-1 rounded flex-1"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        className="border p-1 rounded w-20"
        value={points}
        onChange={(e) => setPoints(e.target.value)}
      />

      <button
        onClick={save}
        className="bg-blue-500 text-white px-2 rounded"
      >
        Save
      </button>
    </div>
  );
}
