export const KNOWN_SPA_ROUTES = new Set<string>([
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

export function isKnownSpaRoute(pathname: string): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return KNOWN_SPA_ROUTES.has(normalized) || /^\/circles\/[^/]+$/.test(normalized) || /^\/read\/[a-z0-9-]+(?:\/\d{1,3})?$/i.test(normalized);
}

export const EXPLOIT_PROBE_REGEX =
  /^(?:\/(?:wp-(?:admin|login|content|includes|json)|wordpress|wp|\.env|\.git|cgi-bin|phpmyadmin|xmlrpc\.php|setup\.php|pma|webdav)(?:[/._-].*)?|\/.*(?:\.php|\.sql|\.bak|\.conf|\.asp|\.aspx|\.jsp))$/i;

export const CSP_REPORT_ONLY =
  "default-src 'self'; script-src 'self' 'unsafe-eval' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.groq.com https://cloudflareinsights.com; worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'";

const FILE_EXT = /\.[a-zA-Z0-9]{1,8}$/;

export interface PagesEnv {
  ASSETS: { fetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response> };
}

export interface PagesContext {
  request: Request;
  env: PagesEnv;
  next: () => Promise<Response>;
}

function notFoundPlainText(cacheControl: string): Response {
  return new Response("Not Found", {
    status: 404,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": cacheControl,
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
      "Permissions-Policy": "camera=(), microphone=(self), geolocation=()",
    },
  });
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const url = new URL(context.request.url);
  const { pathname } = url;

  if (EXPLOIT_PROBE_REGEX.test(pathname)) {
    return notFoundPlainText("public, max-age=86400");
  }

  if (pathname.startsWith("/assets/")) {
    const res = await context.next();
    const contentType = (res.headers.get("content-type") ?? "").toLowerCase();
    if (res.status === 404 || contentType.includes("text/html")) {
      return notFoundPlainText("no-store");
    }
    return res;
  }

  const res = await context.next();
  if (res.status !== 404) {
    return res;
  }

  const isSafeMethod = context.request.method === "GET" || context.request.method === "HEAD";
  if (isSafeMethod && isKnownSpaRoute(pathname)) {
    const spaRes = await context.env.ASSETS.fetch(
      new Request(new URL("/", context.request.url).toString(), context.request)
    );
    const headers = new Headers(spaRes.headers);
    headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    headers.set("X-Frame-Options", "DENY");
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Permissions-Policy", "camera=(), microphone=(self), geolocation=()");
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    headers.set("Content-Security-Policy-Report-Only", CSP_REPORT_ONLY);
    if (url.hostname.endsWith(".pages.dev")) {
      headers.set("X-Robots-Tag", "noindex");
    }
    return new Response(spaRes.body, {
      status: spaRes.status,
      statusText: spaRes.statusText,
      headers,
    });
  }

  if (FILE_EXT.test(pathname)) {
    return notFoundPlainText("no-store");
  }

  return res;
}
