async function rateLimit(client, key, limit = 5, window = 60) {
  const count = await client.incr(key);
  if (count === 1) await client.expire(key, window);
  return count <= limit;
}
