import type {
  DealPage,
  ProductPage,
} from "../types/catalogue";

interface ApiSuccess<T> {
  success: true;
  message: string;
  data: T;
}

interface ApiFailure {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export class ApiClientError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly status = 0,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

function getApiBaseUrl(): URL {
  const configuredUrl = import.meta.env.VITE_API_BASE_URL?.trim();

  if (!configuredUrl) {
    throw new ApiClientError(
      "The NEXORA API has not been connected yet.",
      "API_NOT_CONFIGURED",
    );
  }

  let url: URL;

  try {
    url = new URL(configuredUrl);
  } catch {
    throw new ApiClientError(
      "The configured API address is invalid.",
      "INVALID_API_URL",
    );
  }

  const isLocalHttp =
    url.protocol === "http:" &&
    (url.hostname === "localhost" || url.hostname === "127.0.0.1");

  if (
    (url.protocol !== "https:" && !isLocalHttp) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    throw new ApiClientError(
      "The API address must use HTTPS (HTTP is allowed only on localhost).",
      "UNSAFE_API_URL",
    );
  }

  return url;
}

async function requestData<T>(path: string): Promise<T> {
  const baseUrl = getApiBaseUrl();
  const normalizedBase = baseUrl.href.endsWith("/")
    ? baseUrl
    : new URL(`${baseUrl.href}/`);
  const requestUrl = new URL(path.replace(/^\/+/, ""), normalizedBase);

  let response: Response;

  try {
    response = await fetch(requestUrl, {
      method: "GET",
      headers: { Accept: "application/json" },
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
    });
  } catch {
    throw new ApiClientError(
      "NEXORA could not connect to the catalogue service.",
      "API_NETWORK_ERROR",
    );
  }

  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    throw new ApiClientError(
      "The catalogue service returned an invalid response.",
      "INVALID_API_RESPONSE",
      response.status,
    );
  }

  if (
    typeof payload === "object" &&
    payload !== null &&
    "success" in payload &&
    payload.success === false &&
    "error" in payload
  ) {
    const failure = payload as ApiFailure;
    throw new ApiClientError(
      failure.error.message,
      failure.error.code,
      response.status,
    );
  }

  if (!response.ok) {
    throw new ApiClientError(
      "The catalogue service is temporarily unavailable.",
      "API_REQUEST_FAILED",
      response.status,
    );
  }

  if (
    typeof payload !== "object" ||
    payload === null ||
    !("success" in payload) ||
    payload.success !== true ||
    !("data" in payload)
  ) {
    throw new ApiClientError(
      "The catalogue service returned an unexpected response.",
      "INVALID_API_RESPONSE",
      response.status,
    );
  }

  return (payload as ApiSuccess<T>).data;
}

export async function getProducts(options: {
  query?: string;
  category?: string;
  limit?: number;
} = {}): Promise<ProductPage> {
  const params = new URLSearchParams();

  if (options.query?.trim()) params.set("q", options.query.trim());
  if (options.category?.trim()) params.set("category", options.category.trim());
  if (options.limit !== undefined) params.set("limit", String(options.limit));

  const suffix = params.size > 0 ? `?${params.toString()}` : "";
  return requestData<ProductPage>(`api/v1/products${suffix}`);
}

export async function getDeals(limit = 12): Promise<DealPage> {
  const params = new URLSearchParams({ limit: String(limit) });
  return requestData<DealPage>(`api/v1/deals?${params.toString()}`);
}
