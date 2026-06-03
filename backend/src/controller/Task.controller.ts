import type { Request, Response, NextFunction } from "express";
import * as taskService from "../services/Task.service";
import { AppError } from "../utils/errors";

export async function updateTaskStatus(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { taskId } = req.params;
    if (!taskId || typeof taskId !== "string") {
      res.status(400).json({ error: "Task id is required" });
      return;
    }

    const { status } = req.body as { status?: unknown };
    if (status === undefined) {
      res.status(400).json({ error: "status is required in request body" });
      return;
    }

    const task = taskService.updateStatus(taskId, status);
    res.status(200).json(task);
  } catch (e) {
    try {
      if (e instanceof AppError) {
        res.status(e.statusCode).json({ error: e.message, code: e.code });
        return;
      }
      next(e);
    } catch {
      next(e);
    }
  }
}
