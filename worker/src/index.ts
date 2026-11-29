
import { applySecurityHeaders, methodNotAllowed } from "./middleware/security";
import { handleError } from "./utils/errors";

interface Env {
  APP_ENV?: string;
}

function jsonResponse(
  body: Record<string, unknown>,
  status = 200
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    try {
      const url = new URL(request.url);
      let response: Response;

      if (url.pathname === "/api/v1/health") {
        if (request.method !== "GET") {
          response = methodNotAllowed();
        } else {
          response = jsonResponse({
            success: true,
            message: "NEXORA API is running",
            data: {
              service: "nexora-api",
              environment: env.APP_ENV ?? "development",
              version: "1.0.0",
            },
          });
        }
      } else {
        response = jsonResponse(
          {
            success: false,
            message: "API endpoint not found",
          },
          404
        );
      }

      return applySecurityHeaders(response);
    } catch (error) {
      return applySecurityHeaders(handleError(error));
    }
  },
} satisfies ExportedHandler<Env>;
