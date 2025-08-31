const Redis = require("ioredis");

// 🔑 Replace <YOUR_PASSWORD> with the real one from your Aiven Valkey URL
const VALKEY_URL = "";

const client = new Redis(VALKEY_URL, {
  tls: {}   // Aiven requires TLS
});

client.on("connect", () => {
  console.log("✅ Connected to Valkey!");
});

client.on("error", (err) => {
  console.error("❌ Connection error:", err);
});

(async () => {
  try {
    const pong = await client.ping();
    console.log("PING →", pong); // should be "PONG"
    await client.quit();
  } catch (e) {
    console.error("❌ Test failed:", e);
  }
})();
