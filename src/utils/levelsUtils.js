export const LEVELS = [
    { level: 1, minPoints: 0, title: "Beginner" },
    { level: 2, minPoints: 2000, title: "Starter" },
    { level: 3, minPoints: 5000, title: "Builder" },
    { level: 4, minPoints: 10000, title: "Focused" },
    { level: 5, minPoints: 20000, title: "Disciplined" },
    { level: 6, minPoints: 35000, title: "Consistent" },
    { level: 7, minPoints: 50000, title: "Elite" },
    { level: 8, minPoints: 75000, title: "Master" },
    { level: 9, minPoints: 100000, title: "Legend" },
  ];
  
  export function getLevel(points) {
    let currentLevel = LEVELS[0];
  
    for (let lvl of LEVELS) {
      if (points >= lvl.minPoints) {
        currentLevel = lvl;
      }
    }
  
    return currentLevel;
  }
  
  export function getNextLevel(points) {
    const current = getLevel(points);
    const nextIndex = LEVELS.findIndex(
      (l) => l.level === current.level
    ) + 1;
  
    return LEVELS[nextIndex] || null;
  }
  
  export function getProgressToNextLevel(points) {
    const current = getLevel(points);
    const next = getNextLevel(points);
  
    if (!next) {
      return { percent: 100, remaining: 0 };
    }
  
    const progress =
      ((points - current.minPoints) /
        (next.minPoints - current.minPoints)) *
      100;
  
    return {
      percent: Math.min(100, Math.floor(progress)),
      remaining: next.minPoints - points,
    };
  }
  