import dotenv from "dotenv";
import app from "./app";
import { logger } from "./utils/logger";

dotenv.config();

const PORT = Number(process.env.PORT) || 3001;

process.on("unhandledRejection", (reason) => {
  logger.error("unhandled rejection", {
    error: reason instanceof Error ? reason.message : String(reason),
  });
});

try {
  app.listen(PORT, () => {
    logger.info("server started", { port: PORT });
  });
} catch (e) {
  logger.error("failed to start server", {
    error: e instanceof Error ? e.message : String(e),
  });
  process.exit(1);
}
