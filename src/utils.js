// Calculate a random score between min and max
export function calculateScore(min = -100, max = 100) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Sort leaderboard and return top 10
export function sortLeadersTable(data) {
  const sorted = data.sort((a, b) => b.totalPoints - a.totalPoints);
  return sorted.length > 10 ? sorted.slice(0, 10) : sorted;
}

// Check if the current score is a high score and update leaderboard
export function updateLeaderboard(name, totalPoints, clicks, leaders) {
  const leaderTable = [...leaders];
  const existsInTable = leaderTable.find((el) => el.name === name);

  if (existsInTable && existsInTable.totalPoints < totalPoints) {
    leaderTable.splice(leaderTable.indexOf(existsInTable), 1);
  }

  const data = { name, totalPoints, clicks };
  leaderTable.push(data);
  return sortLeadersTable(leaderTable);
}
