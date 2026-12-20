import { config } from "../config/config.js";
import { ApiError } from "../utils/apiError.js";
import { ERROR_CODES } from "../constatnts/error.constants.js";

export function queryLengthLimit() {
  const qIndex = req.originalUrl.index("?");
  if (qIndex !== -1) {
    const queryLength = req.originalUrl.length - rawQueryIndex - 1;
    if (queryLength > config.avatar.maxQueryLength) {
      throw new ApiError(
        413,
        ERROR_CODES.LIMIT_EXCEEDED,
        `Query string exceeds maximum allowed length of ${config.avatar.maxQueryLength} characters.`,
      );
    }
    next();
  }
}
