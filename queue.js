async function enqueue(client, queue, job) {
  await client.lPush(queue, JSON.stringify(job));
}
async function dequeue(client, queue) {
  const raw = await client.rPop(queue);
  return raw ? JSON.parse(raw) : null;
}
