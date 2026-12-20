import { createApp } from "./app.js";
import { config } from "./config/config.js";

const app = createApp();

const server = app.listen(config.port, () => {
  console.log(
    `AvatarPlace API running at http://localhost:${config.port} (env: ${config.nodeEnv})`,
  );
});

// Graceful shutdown
function shutdown(signal) {
  console.log(`Received ${signal}. Shutting down gracefully...`);
  server.close(() => {
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 5000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
