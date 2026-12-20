import { config } from "../config/config.js";

export function getMetaData(_req, res) {
  return res.status(200).json({
    success: true,
    name: "AvatarPlace",
    version: "1.0.0",
    baseUrl: config.publicBaseUrl,
    limits: {
      minSize: config.avatar.minSize,
      maxSize: config.avatar.maxSize,
      defaultSize: config.avatar.defaultSize,
      maxNameLength: config.avatar.maxNameLength,
      maxInitialsLength: config.avatar.maxInitialsLength,
      maxSeedLength: config.avatar.maxSeedLength,
      maxQueryLength: config.avatar.maxQueryLength,
      rateLimitWindowMs: config.rateLimit.windowMs,
      rateLimitMax: config.rateLimit.max,
    },
    links: {
      githubRepoUrl: config.links.githubRepoUrl || null,
      contactEmail: config.links.contactEmail || null,
    },
  });
}
