async function addScore(client, user, score) {
  await client.zAdd("leaderboard", [{ score, value: user }]);
}
async function topPlayers(client, n = 10) {
  return client.zRangeWithScores("leaderboard", 0, n - 1, { REV: true });
}
