async function acquireLock(client, key, ttl = 10) {
  const ok = await client.set(key, "1", { NX: true, EX: ttl });
  return ok === "OK";
}
async function releaseLock(client, key) {
  await client.del(key);
}
