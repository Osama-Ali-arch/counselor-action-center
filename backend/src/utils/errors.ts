export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class NotFoundError extends AppError {
  constructor(message: string, code?: string) {
    super(404, message, code ?? "NOT_FOUND");
    this.name = "NotFoundError";
  }
}

export class ValidationError extends AppError {
  constructor(message: string, code?: string) {
    super(400, message, code ?? "VALIDATION_ERROR");
    this.name = "ValidationError";
  }
}

export class InternalError extends AppError {
  constructor(message: string, code?: string) {
    super(500, message, code ?? "INTERNAL_ERROR");
    this.name = "InternalError";
  }
}
