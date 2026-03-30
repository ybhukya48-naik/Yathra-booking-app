const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 120;

const bucket = new Map();

function rateLimiter(req, res, next) {
  const key = req.ip || "unknown";
  const now = Date.now();
  const entry = bucket.get(key);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    bucket.set(key, { windowStart: now, count: 1 });
    return next();
  }

  if (entry.count >= MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      message: "Too many requests. Please retry in a minute."
    });
  }

  entry.count += 1;
  return next();
}

module.exports = rateLimiter;
