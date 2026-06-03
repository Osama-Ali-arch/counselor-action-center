import type { Request, Response, NextFunction } from "express";
import * as studentService from "../services/Student.service";
import { AppError } from "../utils/errors";

export async function getActionCenter(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { id } = req.params;
    if (!id || typeof id !== "string") {
      res.status(400).json({ error: "Student id is required" });
      return;
    }

    const data = studentService.getActionCenter(id);
    res.status(200).json(data);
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
