import { createContext, useReducer, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { shouldResetHabit } from "../utils/resetUtils";

export const AppContext = createContext();

const savedState = JSON.parse(localStorage.getItem("habits-app-state"));

const initialState = savedState || {
  habits: [],
  rewards: [],
  points: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_HABIT":
      return {
        ...state,
        habits: [...state.habits, action.payload],
      };

      case "COMPLETE_HABIT":
        return {
          ...state,
          habits: state.habits.map((h) =>
            h.id === action.payload.id
              ? {
                  ...h,
                  streak: action.payload.streak,
                  lastCompleted: action.payload.lastCompleted,
                  dailyCount: action.payload.dailyCount,
                }
              : h
          ),
          points: state.points + action.payload.points,
        };
      

    case "ADD_REWARD":
      return {
        ...state,
        rewards: [...state.rewards, action.payload],
      };

    case "REDEEM_REWARD":
      return {
        ...state,
        points: state.points - action.payload.cost,
      };

    case "RESET_HABITS":
      return {
        ...state,
        habits: state.habits.map((habit) =>
          shouldResetHabit(habit)
            ? {
                ...habit,
                dailyCount: 0, // ✅ correct place to reset
              }
            : habit
        ),
      };

    case "DELETE_HABIT":
      return {
        ...state,
        habits: state.habits.filter((h) => h.id !== action.payload),
      };

    case "EDIT_HABIT":
      return {
        ...state,
        habits: state.habits.map((h) =>
          h.id === action.payload.id
            ? { ...h, ...action.payload.data }
            : h
        ),
      };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Reset daily counts on app load
  useEffect(() => {
    dispatch({ type: "RESET_HABITS" });
  }, []);

  useLocalStorage("habits-app-state", state);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}
