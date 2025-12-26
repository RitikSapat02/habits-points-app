import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import AddReward from "../componenets/Modals/AddReward";

export default function Rewards() {
  const { state, dispatch } = useContext(AppContext);

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-3">Rewards</h2>

      <AddReward />

      <div className="mt-4 space-y-2">
        {state.rewards.map((reward) => (
          <div
            key={reward.id}
            className="flex justify-between items-center border-b pb-2"
          >
            <span>
              {reward.icon} {reward.name}
            </span>

            <button
              disabled={state.points < reward.cost}
              onClick={() =>
                dispatch({
                  type: "REDEEM_REWARD",
                  payload: { cost: reward.cost },
                })
              }
              className="bg-green-600 text-white px-3 py-1 rounded disabled:bg-gray-300"
            >
              Redeem ({reward.cost})
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
