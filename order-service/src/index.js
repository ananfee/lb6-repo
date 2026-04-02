import { createClient } from "redis";
import crypto from "crypto";
import http from "http";

const client = createClient({ url: "redis://redis:6379" });
await client.connect();

console.log("[ORDER SERVICE] Started");

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("OK");
  } else {
    res.writeHead(404);
    res.end();
  }
});
server.listen(8020, () => {
  console.log("[ORDER SERVICE] Health check listening on port 8020");
});

setInterval(async () => {
  const order = { 
    orderId: crypto.randomUUID(), 
    user: "Katee", 
    amount: Math.floor(Math.random() * 5000)
  };
  
  await client.publish("orders", JSON.stringify(order));
  console.log("[ORDER SERVICE] Sent:", order);
}, 5000);