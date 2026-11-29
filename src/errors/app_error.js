export class UserError extends Error {
  constructor(message, details, type = "ERROR_SIGNUP", status = 400) {
    super(message);
    this.details = details;
    this.type = type;
    this.status = status;
  }
}

export class AppError extends UserError {
  constructor(message, details, type = "ERROR_UNAUTHORIZED", status = 401) {
    super(message);
    this.details = details;
    this,type = type;
    this.status = status;
  }
}