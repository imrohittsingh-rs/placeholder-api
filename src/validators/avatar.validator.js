import { z } from "zod";
import { config } from "../config/env.js";
import { ApiError } from "../utils/errors.js";
import {
  SUPPORTED_FORMATS,
  SUPPORTED_STYLES,
} from "../constatnts/avatar.constants.js";
import { ERROR_CODES } from "../constants/error.constants.js";

const queryValueSchema = z.union([z.string(), z.array(z.string())]);

const rawQuerySchema = z.object({
  name: queryValueSchema.optional(),
  text: queryValueSchema.optional(),
  size: queryValueSchema.optional(),
  background: queryValueSchema.optional(),
  color: queryValueSchema.optional(),
  rounded: queryValueSchema.optional(),
  fontSize: queryValueSchema.optional(),
  format: queryValueSchema.optional(),
  style: queryValueSchema.optional(),
  seed: queryValueSchema.optional(),
});

function takeSingle(value, field) {
  if (value === undefined) {
    return undefined;
  }
  if (Array.isArray(value)) {
    throw new ApiError(
      400,
      ERROR_CODES.INVALID_PARAMETER,
      `Parameter '${field}' must be provided only once.`,
    );
  }
  return value;
}

function parseSize(raw) {
  if (raw === undefined || raw.trim() === "") {
    return config.avatar.defaultSize;
  }
  if (!/^\d+$/.test(raw.trim())) {
    throw new ApiError(
      400,
      ERROR_CODES.INVALID_PARAMETER,
      "Invalid avatar size.",
    );
  }
  const size = Number.parseInt(raw.trim(), 10);
  if (size < config.avatar.minSize) {
    throw new ApiError(
      400,
      ERROR_CODES.INVALID_PARAMETER,
      `Avatar size must be at least ${config.avatar.minSize}px.`,
    );
  }
  if (size > config.avatar.maxSize) {
    throw new ApiError(
      413,
      ERROR_CODES.LIMIT_EXCEEDED,
      `Avatar size exceeds maximum allowed dimension of ${config.avatar.maxSize}px.`,
    );
  }
  return size;
}

function parseRounded(raw) {
  if (raw === undefined || raw.trim() === "") {
    return false;
  }
  const normalized = raw.trim().toLowerCase();
  if (normalized === "true" || normalized === "1") {
    return true;
  }
  if (normalized === "false" || normalized === "0") {
    return false;
  }
  throw new ApiError(
    400,
    ERROR_CODES.INVALID_PARAMETER,
    "Parameter 'rounded' must be true(1) or false(0).",
  );
}

function parseFontSize(raw, size) {
  if (raw === undefined || raw.trim() === "") {
    return undefined;
  }
  if (!/^\d+$/.test(raw.trim())) {
    throw new ApiError(
      400,
      ERROR_CODES.INVALID_PARAMETER,
      "Invalid fontSize value.",
    );
  }
  const fontSize = Number.parseInt(raw.trim(), 10);
  if (fontSize < 8 || fontSize > size) {
    throw new ApiError(
      400,
      ERROR_CODES.INVALID_PARAMETER,
      `Parameter 'fontSize' must be between 8 and ${size}.`,
    );
  }
  return fontSize;
}

function parseFormat(raw) {
  if (raw === undefined || raw.trim() === "") {
    return "svg";
  }
  const normalized = raw.trim().toLowerCase();
  if (!SUPPORTED_FORMATS.has(normalized)) {
    throw new ApiError(
      415,
      ERROR_CODES.UNSUPPORTED_FORMAT,
      `Unsupported output format '${normalized}'. Supported formats are: ${[...SUPPORTED_FORMATS].join(", ")}.`,
    );
  }
  return normalized;
}

function parseStyle(raw) {
  if (raw === undefined || raw.trim() === "") {
    return "initials";
  }
  const normalized = raw.trim().toLowerCase();
  if (!SUPPORTED_STYLES.has(normalized)) {
    throw new ApiError(
      400,
      ERROR_CODES.INVALID_PARAMETER,
      `Unsupported style '${normalized}'. Supported styles are: ${[...SUPPORTED_STYLES].join(", ")}.`,
    );
  }
  return normalized;
}

function parseSeed(raw) {
  if (raw === undefined || raw.trim() === "") {
    return undefined;
  }
  const trimmed = raw.trim();
  if (trimmed.length > config.avatar.maxSeedLength) {
    throw new ApiError(
      413,
      ERROR_CODES.LIMIT_EXCEEDED,
      `Parameter 'seed' exceeds maximum length of ${config.avatar.maxSeedLength} characters.`,
    );
  }
  return trimmed;
}

// check parameters and parse them into a usable format (by zod)
function parseRaw(query) {
  const result = rawQuerySchema.safeParse(query);
  if (!result.success) {
    throw new ApiError(
      400,
      ERROR_CODES.INVALID_PARAMETER,
      "Invalid query parameters.",
    );
  }
  return result.data;
}

// parse common parameters for all avatar types
function parseCommon(data) {
  const size = parseSize(takeSingle(data.size, "size"));
  const rounded = parseRounded(takeSingle(data.rounded, "rounded"));
  const fontSize = parseFontSize(takeSingle(data.fontSize, "fontSize"), size);
  const format = parseFormat(takeSingle(data.format, "format"));
  const style = parseStyle(takeSingle(data.style, "style"));
  const seed = parseSeed(takeSingle(data.seed, "seed"));
  const background = takeSingle(data.background, "background")?.trim();
  const color = takeSingle(data.color, "color")?.trim();

  return {
    size,
    background: background || undefined,
    color: color || undefined,
    rounded,
    fontSize,
    format,
    style,
    seed,
  };
}

export function validateAvatarNameQuery(query) {
  const parsedQuery = parseRaw(query);
  const name = takeSingle(parsedQuery.name, "name");
  if (!name) {
    throw new ApiError(
      400,
      ERROR_CODES.MISSING_PARAMETER,
      "The 'name' parameter is required.",
    );
  }
  if (name.length > config.avatar.maxNameLength) {
    throw new ApiError(
      413,
      ERROR_CODES.LIMIT_EXCEEDED,
      `Parameter 'name' exceeds maximum length of ${config.avatar.maxNameLength} characters.`,
    );
  }

  return {
    name,
    ...parseCommon(data),
  };
}

export function validateAvatarInitialsQuery(query) {
  const data = parseRaw(query);
  const text = takeSingle(data.text, "text")?.trim();

  if (!text) {
    throw new ApiError(
      400,
      ERROR_CODES.MISSING_PARAMETER,
      "The 'text' parameter is required.",
    );
  }
  if (text.length > config.avatar.maxInitialsLength) {
    throw new ApiError(
      413,
      ERROR_CODES.LIMIT_EXCEEDED,
      `Parameter 'text' exceeds maximum length of ${config.avatar.maxInitialsLength} characters.`,
    );
  }

  return {
    text,
    ...parseCommon(data),
  };
}

export function validateAvatarRandomQuery(query) {
  const data = parseRaw(query);
  return parseCommon(data);
}