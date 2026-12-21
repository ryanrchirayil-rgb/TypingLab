// Correct = characters currently matching the passage (fixed mistakes are not counted).
export function stats(typed, target, seconds) {
  let correct = 0;
  for (let i = 0; i < typed.length; i++) if (typed[i] === target[i]) correct++;
  return {
    correct,
    wrong: typed.length - correct,
    wpm: seconds > 0 ? Math.round(correct / 5 / (Math.max(seconds, 1) / 60)) : 0,
    accuracy: typed.length ? Math.round(correct / typed.length * 100) : 100
  };
}
