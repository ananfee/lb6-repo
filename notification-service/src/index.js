import { createClient } from "redis";
import http from "http";

const client = createClient({ url: "redis://redis:6379" });
await client.connect();

console.log("[NOTIFICATION SERVICE] Waiting for messages...");

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("OK");
  } else {
    res.writeHead(404);
    res.end();
  }
});
server.listen(8080, () => {
  console.log("[NOTIFICATION SERVICE] Health check listening on port 8080");
});

await client.subscribe("orders", (message) => {
  const order = JSON.parse(message);
  console.log("[NOTIFICATION SERVICE] New order:", order);
});