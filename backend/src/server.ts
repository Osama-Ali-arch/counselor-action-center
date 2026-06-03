import cors from "cors";
import dotenv from "dotenv";
import express, { type Request, type Response, type NextFunction } from "express";
import studentRoutes from "./routes/Student.route";
import taskRoutes from "./routes/Task.route";
import { AppError } from "./utils/errors";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.use("/students", studentRoutes);
app.use("/tasks", taskRoutes);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "Route not found" });
});

app.use(
  (err: unknown, _req: Request, res: Response, _next: NextFunction): void => {
    try {
      const status = err instanceof AppError ? err.statusCode : 500;
      const message =
        err instanceof AppError ? err.message : "Internal server error";
      const code = err instanceof AppError ? err.code : undefined;
      if (process.env.NODE_ENV !== "production") {
        console.error(err);
      }
      res.status(status).json({ error: message, ...(code && { code }) });
    } catch {
      res.status(500).json({ error: "Internal server error" });
    }
  },
);

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection:", reason);
});

try {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
} catch (e) {
  console.error("Failed to start server:", e);
  process.exit(1);
}
