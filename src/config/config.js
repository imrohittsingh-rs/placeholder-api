function parsePositiveInt(value, fallback) {
  if (!value) {
    return fallback;
  }
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export const config = {
  port: parsePositiveInt(process.env.PORT, 3000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  publicBaseUrl: process.env.PUBLIC_BASE_URL ?? "http://localhost:3000",
  avatar: {
    minSize: parsePositiveInt(process.env.MIN_AVATAR_SIZE, 16),
    maxSize: parsePositiveInt(process.env.MAX_AVATAR_SIZE, 1024),
    defaultSize: parsePositiveInt(process.env.DEFAULT_AVATAR_SIZE, 128),
    maxNameLength: parsePositiveInt(process.env.MAX_NAME_LENGTH, 100),
    maxInitialsLength: parsePositiveInt(process.env.MAX_INITIALS_LENGTH, 3),
    maxSeedLength: parsePositiveInt(process.env.MAX_SEED_LENGTH, 128),
    maxQueryLength: parsePositiveInt(process.env.MAX_QUERY_LENGTH, 512),
  },
  rateLimit: {
    windowMs: parsePositiveInt(process.env.RATE_LIMIT_WINDOW_MS, 60_000),
    max: parsePositiveInt(process.env.RATE_LIMIT_MAX, 120),
  },
  links: {
    githubRepoUrl: (process.env.GITHUB_REPO_URL ?? "").trim(),
    contactEmail: (process.env.CONTACT_EMAIL ?? "").trim(),
  },
};
