async function saveSession(client, sid, data) {
  await client.set(`session:${sid}`, JSON.stringify(data), { EX: 3600 });
}
async function getSession(client, sid) {
  const raw = await client.get(`session:${sid}`);
  return raw ? JSON.parse(raw) : null;
}
