const redis = require("redis");
const client = redis.createClient();
async function getUser(id) {
  const cached = await client.get(`user:${id}`);
  if (cached) return JSON.parse(cached);
  const user = { id, name: "Alice" };
  await client.set(`user:${id}`, JSON.stringify(user), { EX: 60 });
  return user;
}
