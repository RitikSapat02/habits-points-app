import { daysBetween, isSameDay } from "./dateUtils";

export function shouldResetHabit(habit) {
  if (!habit.lastCompleted) return false;

  const today = new Date();
  const last = new Date(habit.lastCompleted);

  if (habit.frequency === "daily") {
    return !isSameDay(last, today);
  }

  if (habit.frequency === "weekly") {
    return daysBetween(habit.lastCompleted, today) >= 7;
  }

  if (habit.frequency === "monthly") {
    return (
      today.getMonth() !== last.getMonth() ||
      today.getFullYear() !== last.getFullYear()
    );
  }

  return false;
}
