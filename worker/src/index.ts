import { Router } from "./utils/router";
import { applySecurityHeaders } from "./middleware/security";
import { applyCorsHeaders, handleCorsPreflight } from "./middleware/cors";
import { handleError } from "./utils/errors";
import { healthRoute } from "./routes/health";
import { categoriesRoute } from "./routes/categories";
import { productsRoute } from "./routes/products";
import { dealsRoute } from "./routes/deals";
import { priceHistoryRoute } from "./routes/price-history";
import { productOffersRoute } from "./routes/product-offers";
import { launchesRoute } from "./routes/launches";

interface Env {
  APP_ENV?: string;
  FRONTEND_ORIGIN?: string;
  DB?: D1Database;
}

const router = new Router<Env>();
router.get("/api/v1/health", ({ request, env }) => healthRoute(request, env));
router.get("/api/v1/categories", ({ request, env }) => categoriesRoute(request, env));
router.get("/api/v1/products", ({ request, env }) => productsRoute(request, env));
router.get("/api/v1/deals", ({ request, env }) => dealsRoute(request, env));
router.get("/api/v1/products/:slug/prices", ({ request, env, params }) => priceHistoryRoute(request, env, params.slug));
router.get("/api/v1/products/:slug/offers", ({ request, env, params }) => productOffersRoute(request, env, params.slug));
router.get("/api/v1/launches", ({ request, env }) => launchesRoute(request, env));

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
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
      const response = applyCorsHeaders(request, handleError(error), env);
      return applySecurityHeaders(response);
    }
  },
} satisfies ExportedHandler<Env>;
