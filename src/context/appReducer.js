case "COMPLETE_HABIT":
  return {
    ...state,
    habits: state.habits.map((h) =>
      h.id === action.payload
        ? { ...h, completed: true, lastCompletedAt: new Date().toISOString() }
        : h
    ),
    points: state.points + action.points,
  };
