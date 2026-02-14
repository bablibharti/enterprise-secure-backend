import http from "http";

const options = {
  hostname: "localhost",
  port: 5000,
  path: "/health",
  method: "GET"
};

const req = http.request(options, res => {
  if (res.statusCode !== 200) {
    console.error("❌ Health check failed");
    process.exit(1);
  } else {
    console.log("✅ Health check passed");
    process.exit(0);
  }
});

req.on("error", () => {
  console.error("❌ Server not reachable");
  process.exit(1);
});

req.end();
