import { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";

export default function AddReward() {
  const { dispatch } = useContext(AppContext);

  const [name, setName] = useState("");
  const [cost, setCost] = useState(50);
  const [icon, setIcon] = useState("🎁");

  const icons = ["🎁", "🎮", "🍕", "🎬", "☕", "🛍️"];

  function submit(e) {
    e.preventDefault();
    if (!name) return;

    dispatch({
      type: "ADD_REWARD",
      payload: {
        id: Date.now(),
        name,
        cost: Number(cost),
        icon,
      },
    });

    setName("");
    setCost(50);
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input
        className="border p-2 w-full rounded"
        placeholder="Reward name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        className="border p-2 w-full rounded"
        placeholder="Cost (points)"
        value={cost}
        onChange={(e) => setCost(e.target.value)}
      />

      <div className="flex gap-2">
        {icons.map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIcon(i)}
            className={`p-2 rounded ${
              icon === i ? "bg-purple-500 text-white" : "bg-gray-200"
            }`}
          >
            {i}
          </button>
        ))}
      </div>

      <button className="bg-purple-600 text-white px-4 py-2 rounded">
        Add Reward
      </button>
    </form>
  );
}
