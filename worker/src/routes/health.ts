
import { methodNotAllowed } from "../middleware/security";

interface HealthEnv {
  APP_ENV?: string;
}

export function healthRoute(
  request: Request,
  env: HealthEnv
): Response {
  if (request.method !== "GET") {
    return methodNotAllowed();
  }

  return new Response(
    JSON.stringify({
      success: true,
      message: "NEXORA API is running",
      data: {
        service: "nexora-api",
        environment: env.APP_ENV ?? "development",
        version: "1.0.0",
        status: "healthy",
      },
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      },
    }
  );
}
