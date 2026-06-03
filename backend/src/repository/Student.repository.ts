import * as dataStore from "../store/dataStore";
import type { Message, Student } from "../types/index";
import { AppError, InternalError } from "../utils/errors";

export function findStudentById(id: string): Student | null {
  try {
    return dataStore.getStudentById(id);
  } catch (e) {
    if (e instanceof AppError) throw e;
    throw new InternalError("Failed to access student data");
  }
}

export function findMessagesByStudentId(studentId: string): Message[] {
  try {
    return dataStore.getMessagesByStudentId(studentId);
  } catch (e) {
    if (e instanceof AppError) throw e;
    throw new InternalError("Failed to access message data");
  }
}
