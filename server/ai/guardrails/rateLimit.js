const buckets = new Map();

const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 10;

export function checkAIRateLimit(userId) {
  if (!userId) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: 60,
    };
  }

  const now = Date.now();

  let bucket = buckets.get(userId);

  if (!bucket || now >= bucket.resetAt) {
    bucket = {
      count: 0,
      resetAt: now + WINDOW_MS,
    };

    buckets.set(userId, bucket);
  }

  if (bucket.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }

  bucket.count += 1;

  return {
    allowed: true,
    remaining: MAX_REQUESTS - bucket.count,
    retryAfter: 0,
  };
}
