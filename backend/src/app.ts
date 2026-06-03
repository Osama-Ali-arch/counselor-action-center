import cors from "cors";
import express, { type Request, type Response, type NextFunction } from "express";
import { requestIdMiddleware } from "./middleware/requestId";
import { requestLoggerMiddleware } from "./middleware/requestLogger";
import studentRoutes from "./routes/Student.route";
import taskRoutes from "./routes/Task.route";
import { AppError } from "./utils/errors";
import { logger } from "./utils/logger";

const app = express();

app.use(requestIdMiddleware);
app.use(requestLoggerMiddleware);
app.use(cors());
app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.use("/students", studentRoutes);
app.use("/tasks", taskRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: "Route not found",
    requestId: req.requestId,
  });
});

app.use(
  (err: unknown, req: Request, res: Response, _next: NextFunction): void => {
    try {
      const status = err instanceof AppError ? err.statusCode : 500;
      const message =
        err instanceof AppError ? err.message : "Internal server error";
      const code = err instanceof AppError ? err.code : undefined;

      logger.error("request failed", {
        requestId: req.requestId,
        method: req.method,
        path: req.originalUrl,
        statusCode: status,
        code,
        error:
          err instanceof Error
            ? { name: err.name, message: err.message, stack: err.stack }
            : String(err),
      });

      res.status(status).json({
        error: message,
        ...(code && { code }),
        requestId: req.requestId,
      });
    } catch {
      res.status(500).json({
        error: "Internal server error",
        requestId: req.requestId,
      });
    }
  },
);

export default app;
