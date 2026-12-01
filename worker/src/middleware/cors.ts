import { getFrontendOrigin } from "../utils/env";

interface CorsEnv {
  FRONTEND_ORIGIN?: string;
}

const ALLOWED_METHODS = "GET, OPTIONS";
const ALLOWED_HEADERS = "Content-Type, Authorization";

function addVaryOrigin(headers: Headers): void {
  const current = headers.get("Vary");
  const values = current
    ? current.split(",").map((value) => value.trim())
    : [];

  if (!values.some((value) => value.toLowerCase() === "origin")) {
    headers.set("Vary", current ? `${current}, Origin` : "Origin");
  }
}

export function handleCorsPreflight(
  request: Request,
  env: CorsEnv
): Response {
  const origin = request.headers.get("Origin");
  const allowedOrigin = getFrontendOrigin(env);
  const requestedMethod = request.headers.get("Access-Control-Request-Method");

  if (
    !origin ||
    !allowedOrigin ||
    origin !== allowedOrigin ||
    (requestedMethod && requestedMethod !== "GET")
  ) {
    return new Response(null, { status: 403 });
  }

  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": allowedOrigin,
      "Access-Control-Allow-Methods": ALLOWED_METHODS,
      "Access-Control-Allow-Headers": ALLOWED_HEADERS,
      "Access-Control-Max-Age": "600",
      "Vary": "Origin",
    },
  });
}

export function applyCorsHeaders(
  request: Request,
  response: Response,
  env: CorsEnv
): Response {
  const headers = new Headers(response.headers);
  const origin = request.headers.get("Origin");
  const allowedOrigin = getFrontendOrigin(env);

  addVaryOrigin(headers);

  if (origin && allowedOrigin && origin === allowedOrigin) {
    headers.set("Access-Control-Allow-Origin", allowedOrigin);
    headers.set("Access-Control-Allow-Methods", ALLOWED_METHODS);
    headers.set("Access-Control-Allow-Headers", ALLOWED_HEADERS);
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
