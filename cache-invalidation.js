async function updateUser(client, id, data) {
  await db.users.update(id, data);
  await client.del(`user:${id}`);
}
async function getUser(client, id) {
  const cached = await client.get(`user:${id}`);
  if (cached) return JSON.parse(cached);
  const user = await db.users.find(id);
  await client.set(`user:${id}`, JSON.stringify(user), { EX: 300 });
  return user;
}
