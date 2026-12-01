
export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly code: string = "INTERNAL_ERROR"
  ) {
    super(message);
    this.name = "AppError";
  }
}

export function handleError(error: unknown): Response {
  let statusCode = 500;
  let message = "An unexpected error occurred";
  let code = "INTERNAL_ERROR";

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
    code = error.code;
  }

  const safeStatus =
    statusCode >= 400 && statusCode <= 599 ? statusCode : 500;

  return new Response(
    JSON.stringify({
      success: false,
      error: {
        code,
        message:
          safeStatus === 500
            ? "An unexpected error occurred"
            : message,
      },
    }),
    {
      status: safeStatus,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    }
  );
}
