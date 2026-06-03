import type { Request, Response, NextFunction } from "express";
import * as studentService from "../services/Student.service";
import { ValidationError } from "../utils/errors";

export async function getActionCenter(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { id } = req.params;
    if (!id || typeof id !== "string") {
      next(new ValidationError("Student id is required"));
      return;
    }

    const data = studentService.getActionCenter(id);
    res.status(200).json(data);
  } catch (e) {
    next(e);
  }
}
