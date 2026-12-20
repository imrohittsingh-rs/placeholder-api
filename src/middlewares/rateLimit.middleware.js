import { rateLimit } from "express-rate-limit";
import { config } from "../config/config.js";
import { ApiError, formatErrorResponse } from "../utils/apiError.js";
import { ERROR_CODES } from "../constatnts/error.constants.js";

export const apiRateLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  limit: config.rateLimit.max,
  legacyHeaders: false,
  standardHeaders: "draft-8",
  skip: (req) => req.path === "/health",
  handler: (_req, res) => {
    const error = new ApiError(
      429,
      ERROR_CODES.RATE_LIMIT_EXCEEDED,
      "Too many requests. Please wait before trying again.",
    );
    return res
      .status(error.statusCode)
      .json(formatErrorResponse(error.code, error.message));
  },
});
