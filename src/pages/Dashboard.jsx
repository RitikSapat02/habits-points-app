import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { getLevel,
    getNextLevel,
    getProgressToNextLevel, } from "../utils/levelsUtils";

export default function Dashboard() {
  const { state } = useContext(AppContext);
  const level = getLevel(state.points);
const nextLevel = getNextLevel(state.points);
const progress = getProgressToNextLevel(state.points);


  return (
    <div className="bg-white p-4 rounded shadow space-y-2">
  <h2 className="text-xl font-semibold">Dashboard</h2>

  <p className="text-lg">
    Points: <strong>{state.points}</strong>
  </p>

  <p className="text-lg">
    Level: <strong>{level.level}</strong> — {level.title}
  </p>

  <div className="w-full bg-gray-200 rounded h-3">
    <div
      className="bg-blue-500 h-3 rounded"
      style={{ width: `${progress.percent}%` }}
    />
  </div>

  {nextLevel ? (
    <p className="text-sm text-gray-500">
      {progress.remaining} points to reach{" "}
      <strong>{nextLevel.title}</strong>
    </p>
  ) : (
    <p className="text-sm text-green-600 font-semibold">
      🎉 Max Level Reached!
    </p>
  )}
</div>

  );
}
