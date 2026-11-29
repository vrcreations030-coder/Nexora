
interface Env {
  APP_ENV?: string;
}

interface ApiResponse {
  success: boolean;
  message: string;
  data?: Record<string, unknown>;
}

function jsonResponse(
  body: ApiResponse,
  status = 200
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
  });
}

export default {
  async fetch(
    request: Request,
    env: Env
  ): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/v1/health") {
      if (request.method !== "GET") {
        return jsonResponse(
          {
            success: false,
            message: "Method not allowed",
          },
          405
        );
      }

      return jsonResponse({
        success: true,
        message: "NEXORA API is running",
        data: {
          service: "nexora-api",
          environment: env.APP_ENV ?? "development",
          version: "1.0.0",
        },
      });
    }

    return jsonResponse(
      {
        success: false,
        message: "API endpoint not found",
      },
      404
    );
  },
} satisfies ExportedHandler<Env>;
