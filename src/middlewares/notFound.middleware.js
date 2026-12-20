import { ApiError, formatErrorResponse } from "../utils/apiError.js";
import { ERROR_CODES } from "../constatnts/error.constants.js";

export function notFoundHandler(req, res) {
  if (req.path.startsWith("/api/")) {
    const error = new ApiError(
      404,
      ERROR_CODES.NOT_FOUND,
      `Endpoint '${req.method} ${req.path}' not found.`,
    );
    return res
      .status(error.statusCode)
      .json(formatErrorResponse(error.code, error.message));
  }

  return res
    .status(404)
    .type("text/plain")
    .send(
      "404 Not Found. Visit / for AvatarPlace or /docs for API documentation.",
    );
}
