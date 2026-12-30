const MEDIA_EXT = /\.(mp4|webm|mov|avi|mkv|ogv|ogg|mp3|wav|flac|m4a)$/i;
const FILE_EXT  = /\.[a-zA-Z0-9]{1,8}$/;

// F-010 FIX: removed 'unsafe-inline' from script-src: Vite ESM production
// builds emit no inline <script> tags. 'unsafe-eval' is retained because
// Transformers.js (ai.worker.ts / whisper.worker.ts) requires it for ONNX
// model execution inside web workers. Track removal in:
// https://github.com/xenova/transformers.js/issues: when upstream drops eval,
// remove 'unsafe-eval' here too.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-eval' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob:",
  "connect-src 'self' https://*.supabase.co https://api.groq.com wss://*.supabase.co https://cloudflareinsights.com",
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
].join("; ");

// Rate Limiting: 60 nav requests / 60s per key.
// Key = JWT sub for authenticated users, CF-Connecting-IP for guests.
// Gracefully skipped when RATE_LIMITER binding is not configured.
function extractRateLimitKey(request: Request): string {
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const auth = request.headers.get("Authorization") ?? "";
  if (auth.startsWith("Bearer ")) {
    try {
      const payload = JSON.parse(atob(auth.slice(7).split(".")[1]));
      if (payload.sub) return "user:" + payload.sub;
    } catch (_) { /* fall through */ }
  }
  return "ip:" + ip;
}

interface RateLimiter {
  limit(opts: { key: string }): Promise<{ success: boolean }>;
}

interface Env {
  ASSETS: { fetch: typeof fetch };
  RATE_LIMITER?: RateLimiter;
}

const CANONICAL_HOST = "thelampstand.icu";

const KNOWN_SPA_ROUTES = new Set<string>([
  "/",
  "/welcome",
  "/entry",
  "/lite",
  "/onboarding",
  "/app",
  "/daily",
  "/read",
  "/sermon",
  "/guidance",
  "/kids",
  "/saved",
  "/journal",
  "/settings",
  "/examen",
  "/lectio",
  "/circles",
  "/return",
  "/install",
  "/admin",
  "/auth",
  "/reset-password",
  "/legal",
  "/legal/privacy",
  "/legal/terms",
  "/legal/acceptable-use",
  "/legal/disclaimer",
  "/legal/company",
]);

function isKnownSpaRoute(pathname: string): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return KNOWN_SPA_ROUTES.has(normalized) || /^\/circles\/[^/]+$/.test(normalized) || /^\/read\/[a-z0-9-]+(?:\/\d{1,3})?$/i.test(normalized);
}

// Hostile scanner / proxy farm subnets identified in Cloudflare reconnaissance traffic
function isHostileScannerIp(ip: string): boolean {
  return ip.startsWith("185.177.72.") || ip.startsWith("146.70.255.");
}

// Common vulnerability scanner probes targeting non-existent CMS / secrets
const EXPLOIT_PROBE_REGEX =
  /^(?:\/(?:wp-(?:admin|login|content|includes|json)|wordpress|wp|\.env|\.git|cgi-bin|phpmyadmin|xmlrpc\.php|setup\.php|pma|webdav)(?:[/._-].*)?|\/.*(?:\.php|\.sql|\.bak|\.conf|\.asp|\.aspx|\.jsp))$/i;

const STATIC_IMMUTABLE_EXT = /\.(woff2?|ttf|eot)$/i;
const STATIC_MEDIA_EXT = /\.(png|jpe?g|webp|avif|svg|ico|gif|mp3|wav|ogg|mp4|webm|m4a|wasm)$/i;

function addSecurityHeaders(headers: Headers): void {
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  headers.set("Permissions-Policy", "camera=(), microphone=(self), geolocation=()");
  headers.set("Content-Security-Policy", CSP);
}

// Deterministic edge & browser Cache-Control:
// - HTML navigations: no-store (prevents stale chunk loading across deployments)
// - Hashed Vite bundle chunks (/assets/*) & fonts: 1-year immutable
// - Service worker (/sw.js) and its page list (/precache-assets.js), and /version.json: no-cache, no-store, must-revalidate
// - PWA manifest (/manifest.json): always revalidated, so phones notice a new icon at once
// - Recorded readings (/recordings/*): 30 days, because each is named after the words it holds
// - Static media, icons, and discovery files: 24-hour edge cache with 7-day stale-while-revalidate
function applyCacheHeaders(headers: Headers, pathname: string, isHtml: boolean): void {
  if (isHtml) {
    headers.set("Cache-Control", "no-store");
    return;
  }
  if (pathname.startsWith("/assets/") || STATIC_IMMUTABLE_EXT.test(pathname)) {
    headers.set("Cache-Control", "public, max-age=31536000, immutable");
    return;
  }
  if (pathname === "/sw.js" || pathname === "/precache-assets.js" || pathname === "/version.json") {
    headers.set("Cache-Control", "no-cache, no-store, must-revalidate");
    return;
  }
  if (pathname === "/manifest.json") {
    headers.set("Cache-Control", "no-cache");
    return;
  }
  if (pathname.startsWith("/recordings/")) {
    headers.set("Cache-Control", "public, max-age=2592000");
    return;
  }
  if (pathname === "/robots.txt" || pathname === "/sitemap.xml" || STATIC_MEDIA_EXT.test(pathname)) {
    headers.set("Cache-Control", "public, max-age=86400, stale-while-revalidate=604800");
    return;
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    // Health endpoint: never touches ASSETS
    if (pathname === "/health") {
      return new Response(
        JSON.stringify({ status: "healthy", service: "lampstand-static-spa" }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
            "X-Frame-Options": "DENY",
            "Referrer-Policy": "strict-origin-when-cross-origin",
            "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
            "Permissions-Policy": "camera=(), microphone=(self), geolocation=()",
            "Content-Security-Policy": CSP,
          },
        }
      );
    }

    // Canonical Host Consolidation: 301 redirect all www / pages.dev / workers.dev alias hostnames to canonical apex
    if (
      url.hostname !== CANONICAL_HOST &&
      (url.hostname === `www.${CANONICAL_HOST}` ||
        url.hostname.endsWith(".pages.dev") ||
        url.hostname.endsWith(".workers.dev") ||
        url.hostname.endsWith(`.${CANONICAL_HOST}`))
    ) {
      const targetUrl = new URL(request.url);
      targetUrl.protocol = "https:";
      targetUrl.hostname = CANONICAL_HOST;
      targetUrl.port = "";
      return Response.redirect(targetUrl.toString(), 301);
    }

    // Exploit Probe Defense: drop vulnerability scanning noise at the edge without touching ASSETS
    if (EXPLOIT_PROBE_REGEX.test(pathname)) {
      return new Response("Forbidden", {
        status: 403,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=86400",
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "DENY",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
        },
      });
    }

    // Hostile Scanner Subnet Rejection: block known aggressive scanning operations at the edge
    const clientIp = request.headers.get("CF-Connecting-IP") ?? "";
    if (isHostileScannerIp(clientIp)) {
      return new Response("Forbidden", {
        status: 403,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=86400",
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "DENY",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
        },
      });
    }

    // Stream media directly with security and caching headers
    if (MEDIA_EXT.test(pathname)) {
      const resp = await env.ASSETS.fetch(request);
      const headers = new Headers(resp.headers);
      addSecurityHeaders(headers);
      if (resp.status === 404) {
        headers.set("Cache-Control", "no-store");
      } else {
        applyCacheHeaders(headers, pathname, false);
      }
      return new Response(resp.body, {
        status: resp.status,
        statusText: resp.statusText,
        headers,
      });
    }

    const isSafeMethod = request.method === "GET" || request.method === "HEAD";
    const isHtmlNavigation =
      request.method === "GET" &&
      (request.headers.get("accept") ?? "").includes("text/html");

    // Rate limit navigation requests only
    if (isHtmlNavigation && env.RATE_LIMITER) {
      const key = extractRateLimitKey(request);
      const { success } = await env.RATE_LIMITER.limit({ key });
      if (!success) {
        return new Response(
          JSON.stringify({ error: "Too Many Requests", retryAfter: 60 }),
          {
            status: 429,
            headers: {
              "Content-Type": "application/json",
              "Retry-After": "60",
              "Cache-Control": "no-store",
            },
          }
        );
      }
    }

    // SPA fallback: try the real path first; only known SPA routes fall back to / on GET/HEAD
    let resp = await env.ASSETS.fetch(request);
    let fellBackToSpa = false;
    if (isSafeMethod && resp.status === 404 && !FILE_EXT.test(pathname) && isKnownSpaRoute(pathname)) {
      resp = await env.ASSETS.fetch(
        new Request(new URL("/", request.url).toString(), request)
      );
      fellBackToSpa = true;
    }

    // Treat response as HTML only when it fell back to SPA shell, has text/html content-type,
    // or is a headerless navigation request without a file extension
    const contentType = (resp.headers.get("content-type") ?? "").toLowerCase();
    const isHtml =
      fellBackToSpa ||
      contentType.includes("text/html") ||
      (!contentType && isHtmlNavigation && !FILE_EXT.test(pathname));

    const headers = new Headers(resp.headers);
    addSecurityHeaders(headers);
    if (resp.status === 404) {
      headers.set("Cache-Control", "no-store");
    } else {
      applyCacheHeaders(headers, pathname, isHtml);
    }
    return new Response(resp.body, {
      status: resp.status,
      statusText: resp.statusText,
      headers,
    });
  },
};
