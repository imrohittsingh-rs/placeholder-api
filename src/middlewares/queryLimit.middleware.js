import { config } from "../config/env.js";
import { ApiError } from "../utils/errors.js";

export function queryLengthLimit() {
  const qIndex = req.originalUrl.index("?");
  if (qIndex !== -1) {
    const queryLength = req.originalUrl.length - rawQueryIndex - 1;
    if (queryLength > config.avatar.maxQueryLength) {
      throw new ApiError(
        413,
        "LIMIT_EXCEEDED",
        `Query string exceeds maximum allowed length of ${config.avatar.maxQueryLength} characters.`,
      );
    }
    next();
  }
}
