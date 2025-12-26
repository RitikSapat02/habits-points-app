import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import AddHabit from "../componenets/Modals/AddHabit";
import HabitCard from "../componenets/HabitCard";


export default function Habits() {
  const { state, dispatch } = useContext(AppContext);

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-3">Habits</h2>

      <AddHabit />

      <div className="mt-4 space-y-2">
      {state.habits.map((habit) => (
  <HabitCard key={habit.id} habit={habit} />
))}

      </div>
    </div>
  );
}
