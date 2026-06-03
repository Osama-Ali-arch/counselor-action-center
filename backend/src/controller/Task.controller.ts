import type { Request, Response, NextFunction } from "express";
import * as taskService from "../services/Task.service";
import { ValidationError } from "../utils/errors";

export async function updateTaskStatus(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { taskId } = req.params;
    if (!taskId || typeof taskId !== "string") {
      next(new ValidationError("Task id is required"));
      return;
    }

    const { status } = req.body as { status?: unknown };
    if (status === undefined) {
      next(new ValidationError("status is required in request body"));
      return;
    }

    const task = taskService.updateStatus(taskId, status);
    res.status(200).json(task);
  } catch (e) {
    next(e);
  }
}
