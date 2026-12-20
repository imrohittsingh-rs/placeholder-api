import { ERROR_CODES } from "../constants/error.constants.js";
import { ApiError } from "../utils/errors.js";

// Extracts the first character of a word that is a letter or digit
export function extractInitials(rawName) {
  const cleaned = rawName.trim().replace(/\s+/g, " ");
  if (!cleaned) {
    throw new ApiError(
      400,
      ERROR_CODES.MISSING_PARAMETER,
      "The 'name' parameter is required.",
    );
  }

  const words = cleaned
    .split(" ")
    .map((word) => word.replace(/^[^\p{L}\p{N}]+/gu, "")) // Remove leading non-letter/digit characters
    .filter((word) => word.length > 0);

  if (words.length === 0) {
    throw new ApiError(
      400,
      ERROR_CODES.INVALID_PARAMETER,
      "The 'name' parameter must contain at least one letter or digit.",
    );
  }

  const firstChar = getFirstChar(words[0]);
  if (words.length === 1) {
    return firstChar.toUpperCase();
  }

  const lastChar = getFirstChar(words[words.length - 1]);
  return `${firstChar}${lastChar}`.toUpperCase();
}

// Validates and normalizes user-supplied initials for GET /api/avatar/initials
export function normalizeCustomInitials(rawText, maxLength) {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new ApiError(
      400,
      ERROR_CODES.MISSING_PARAMETER,
      "The 'text' parameter is required.",
    );
  }

  if (trimmed.length > maxLength) {
    throw new ApiError(
      413,
      ERROR_CODES.LIMIT_EXCEEDED,
      `The 'text' parameter must not exceed ${maxLength} characters.`,
    );
  }

  if (!/^[\p{L}\p{N}]+$/u.test(trimmed)) {
    throw new ApiError(
      400,
      ERROR_CODES.INVALID_PARAMETER,
      "The 'text' parameter may only contain letters and numbers.",
    );
  }

  return trimmed.toUpperCase();
}

function getFirstChar(word) {
  const chars = Array.from(word);
  return chars[0] ?? "";
}