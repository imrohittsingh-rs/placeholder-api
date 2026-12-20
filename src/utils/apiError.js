export class ApiError extends Error {
  constructor(statusCode, code, message) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

export function formatErrorResponse(code, message) {
  return {
    success: false,
    error: {
      code,
      message,
    },
  };
}

