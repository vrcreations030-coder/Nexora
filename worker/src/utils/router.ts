
import { AppError } from "./errors";

export type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE";

export interface RouteContext<Env> {
  request: Request;
  env: Env;
  params: Record<string, string>;
}

export type RouteHandler<Env> = (
  context: RouteContext<Env>
) => Response | Promise<Response>;

interface RouteDefinition<Env> {
  method: HttpMethod;
  path: string;
  handler: RouteHandler<Env>;
}

export class Router<Env> {
  private routes: RouteDefinition<Env>[] = [];

  register(
    method: HttpMethod,
    path: string,
    handler: RouteHandler<Env>
  ): this {
    this.routes.push({ method, path, handler });
    return this;
  }

  get(path: string, handler: RouteHandler<Env>): this {
    return this.register("GET", path, handler);
  }

  post(path: string, handler: RouteHandler<Env>): this {
    return this.register("POST", path, handler);
  }

  put(path: string, handler: RouteHandler<Env>): this {
    return this.register("PUT", path, handler);
  }

  patch(path: string, handler: RouteHandler<Env>): this {
    return this.register("PATCH", path, handler);
  }

  delete(path: string, handler: RouteHandler<Env>): this {
    return this.register("DELETE", path, handler);
  }

  async handle(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const method = request.method.toUpperCase();

    for (const route of this.routes) {
      const params = this.matchPath(route.path, pathname);

      if (!params) continue;

      if (route.method !== method) continue;

      return await route.handler({
        request,
        env,
        params,
      });
    }

    const pathExists = this.routes.some(
      (route) => this.matchPath(route.path, pathname) !== null
    );

    if (pathExists) {
      throw new AppError(
        405,
        "Method not allowed",
        "METHOD_NOT_ALLOWED"
      );
    }

    throw new AppError(
      404,
      "API endpoint not found",
      "NOT_FOUND"
    );
  }

  private matchPath(
    routePath: string,
    requestPath: string
  ): Record<string, string> | null {
    const routeSegments = routePath.split("/").filter(Boolean);
    const requestSegments = requestPath.split("/").filter(Boolean);

    if (routeSegments.length !== requestSegments.length) {
      return null;
    }

    const params: Record<string, string> = {};

    for (let i = 0; i < routeSegments.length; i++) {
      const routeSegment = routeSegments[i];
      const requestSegment = requestSegments[i];

      if (routeSegment.startsWith(":")) {
        const paramName = routeSegment.slice(1);

        if (!paramName) return null;

        try {
          params[paramName] = decodeURIComponent(requestSegment);
        } catch {
          return null;
        }

        continue;
      }

      if (routeSegment !== requestSegment) {
        return null;
      }
    }

    return params;
  }
}
