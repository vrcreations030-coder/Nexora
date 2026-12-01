
export type AppEnvironment =
  | "development"
  | "staging"
  | "production";

export interface EnvironmentConfig {
  APP_ENV?: string;
  FRONTEND_ORIGIN?: string;
}

export function getAppEnvironment(
  env: EnvironmentConfig
): AppEnvironment {
  const value = env.APP_ENV?.trim().toLowerCase();

  if (
    value === "development" ||
    value === "staging" ||
    value === "production"
  ) {
    return value;
  }

  return "development";
}

export function getFrontendOrigin(
  env: EnvironmentConfig
): string | null {
  const value = env.FRONTEND_ORIGIN?.trim();

  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);
    const isLocalhost = url.hostname === "localhost";

    if (
      url.protocol !== "https:" &&
      !(url.protocol === "http:" && isLocalhost)
    ) {
      return null;
    }

    if (
      url.pathname !== "/" ||
      url.search.length > 0 ||
      url.hash.length > 0
    ) {
      return null;
    }

    return url.origin;
  } catch {
    return null;
  }
}

export function isProduction(
  env: EnvironmentConfig
): boolean {
  return getAppEnvironment(env) === "production";
}
