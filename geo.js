async function addLocation(client, name, lng, lat) {
  await client.geoAdd("places", { longitude: lng, latitude: lat, member: name });
}
async function nearby(client, lng, lat, radius = 5) {
  return client.geoSearch("places", { longitude: lng, latitude: lat }, { radius, unit: "km" });
}
