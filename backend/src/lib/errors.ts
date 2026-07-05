export class AppError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string, name = "AppError") {
    super(message);
    this.statusCode = statusCode;
    this.name = name;
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Not found") {
    super(404, message, "NotFoundError");
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(401, message, "UnauthorizedError");
  }
}

export class BadRequestError extends AppError {
  constructor(message = "Bad request") {
    super(400, message, "BadRequestError");
  }
}

export class ConflictError extends AppError {
  constructor(message = "Conflict") {
    super(409, message, "ConflictError");
  }
}
