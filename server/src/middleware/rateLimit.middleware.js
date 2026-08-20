import rateLimit from "express-rate-limit";

// General API limiter
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 2000, // 300 requests every 15 minutes
  standardHeaders: true,
  legacyHeaders: false,

  message: {
    error: "Too many requests. Please try again later.",
  },
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,

  standardHeaders: true,
  legacyHeaders: false,

  message: {
    error:
      "Too many login attempts. Please try again in 15 minutes.",
  },
});

export const uploadLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 20,

  standardHeaders: true,
  legacyHeaders: false,

  message: {
    error: "Upload limit reached. Please wait a few minutes.",
  },
});

export const commentLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 15,

  standardHeaders: true,
  legacyHeaders: false,

  message: {
    error: "Comment limit reached. Please wait a few minutes.",
  },
});