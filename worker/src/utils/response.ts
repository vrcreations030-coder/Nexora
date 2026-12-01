
export interface ApiSuccess<T> {
  success: true;
  message: string;
  data: T;
}

export interface ApiFailure {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

function createHeaders(
  additionalHeaders?: HeadersInit
): Headers {
  const headers = new Headers(additionalHeaders);

  headers.set(
    "Content-Type",
    "application/json; charset=utf-8"
  );
  headers.set("Cache-Control", "no-store");
  headers.set("X-Content-Type-Options", "nosniff");

  return headers;
}

export function successResponse<T>(
  data: T,
  message = "Request successful",
  status = 200,
  additionalHeaders?: HeadersInit
): Response {
  const body: ApiSuccess<T> = {
    success: true,
    message,
    data,
  };

  return new Response(JSON.stringify(body), {
    status,
    headers: createHeaders(additionalHeaders),
  });
}

export function createdResponse<T>(
  data: T,
  message = "Resource created successfully"
): Response {
  return successResponse(data, message, 201);
}

export function errorResponse(
  code: string,
  message: string,
  status = 400
): Response {
  const body: ApiFailure = {
    success: false,
    error: {
      code,
      message,
    },
  };

  return new Response(JSON.stringify(body), {
    status,
    headers: createHeaders(),
  });
}
