
import {
  applySecurityHeaders,
} from "./middleware/security";

import { handleError } from "./utils/errors";
import { healthRoute } from "./routes/health";

interface Env {
  APP_ENV?: string;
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
      const url = new URL(request.url);
      let response: Response;

      if (url.pathname === "/api/v1/health") {
        response = healthRoute(request, env);
      } else {
        response = notFoundResponse();
      }

      return applySecurityHeaders(response);
    } catch (error) {
      return applySecurityHeaders(handleError(error));
    }
  },
} satisfies ExportedHandler<Env>;
