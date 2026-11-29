
import { Router } from "./utils/router";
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

const router = new Router<Env>();

router.get("/api/v1/health", ({ request, env }) => {
  return healthRoute(request, env);
});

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
        response = await router.handle(request, env);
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
