/**
 * Centralized security helpers for API routes and request validation.
 */

const ALLOWED_HOSTS = new Set([
  'sovranokitchen.com',
  'www.sovranokitchen.com',
  'raggiogourmetpizza.com',
  'www.raggiogourmetpizza.com',
  'localhost',
  '127.0.0.1',
]);

function isAllowedHost(host: string): boolean {
  const h = host.toLowerCase();
  return (
    ALLOWED_HOSTS.has(h) ||
    h.endsWith('.sovranokitchen.com') ||
    h.endsWith('.raggiogourmetpizza.com') ||
    h.endsWith('.vercel.app')
  );
}

function hostFromUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    return new URL(value).hostname.toLowerCase();
  } catch {
    return null;
  }
}

/**
 * Validates whether the incoming HTTP request originates from an authorized source.
 * Fail-closed: missing Origin is only allowed for same-origin / same-site browser fetches
 * (or an allowlisted Referer). Cross-site and anonymous clients are rejected.
 */
export function isValidOrigin(req: Request): boolean {
  const secFetchSite = (req.headers.get('sec-fetch-site') || '').toLowerCase();
  if (secFetchSite === 'cross-site') {
    return false;
  }

  // Check Origin header if present
  const origin = req.headers.get('origin');
  if (origin) {
    try {
      const url = new URL(origin);
      const host = url.hostname.toLowerCase();

      const isAllowed =
        ALLOWED_HOSTS.has(host) ||
        host.endsWith('.sovranokitchen.com') ||
        host.endsWith('.raggiogourmetpizza.com') ||
        host.endsWith('.vercel.app');

      if (!isAllowed) {
        return false;
      }
    } catch {
      return false;
    }
  }

  // Same-site browser navigations / same-origin GETs often omit Origin.
  if (secFetchSite === 'same-origin' || secFetchSite === 'same-site') {
    return true;
  }

  const refererHost = hostFromUrl(req.headers.get('referer'));
  if (refererHost && isAllowedHost(refererHost)) {
    return true;
  }

  return false;
}

export function getClientIp(req: Request): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown'
  );
}

export function createIpRateLimiter(windowMs: number, maxRequests: number) {
  const rateLimitMap = new Map<string, { count: number; windowStart: number }>();

  return function isRateLimited(identifier: string): boolean {
    const now = Date.now();
    if (rateLimitMap.size > 500) {
      for (const [key, val] of rateLimitMap.entries()) {
        if (now - val.windowStart > windowMs) {
          rateLimitMap.delete(key);
        }
      }
    }

    const entry = rateLimitMap.get(identifier);
    if (!entry || now - entry.windowStart > windowMs) {
      rateLimitMap.set(identifier, { count: 1, windowStart: now });
      return false;
    }
    entry.count += 1;
    return entry.count > maxRequests;
  };
}
