
import { applySecurityHeaders } from "./middleware/security";
import {
  applyCorsHeaders,
  handleCorsPreflight,
} from "./middleware/cors";
import { handleError } from "./utils/errors";
import { healthRoute } from "./routes/health";

interface Env {
  APP_ENV?: string;
  FRONTEND_ORIGIN?: string;
}

function notFoundResponse(): Response {
  return new Response(
    JSON.stringify({
      success: false,
      message: "API endpoint not found",
    }),
    {
      status: 404,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      },
    }
  );
}

export default {
  async fetch(
    request: Request,
    env: Env
  ): Promise<Response> {
    try {
      let response: Response;

      if (request.method === "OPTIONS") {
        response = handleCorsPreflight(request, env);
      } else {
        const url = new URL(request.url);

        if (url.pathname === "/api/v1/health") {
          response = healthRoute(request, env);
        } else {
          response = notFoundResponse();
        }
      }

      response = applyCorsHeaders(request, response, env);
      return applySecurityHeaders(response);
    } catch (error) {
      const response = applyCorsHeaders(
        request,
        handleError(error),
        env
      );

      return applySecurityHeaders(response);
    }
  },
} satisfies ExportedHandler<Env>;
