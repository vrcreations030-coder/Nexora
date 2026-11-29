
export interface ValidationResult<T> {
  valid: boolean;
  data?: T;
  errors: string[];
}

export function validateRequiredString(
  value: unknown,
  fieldName: string,
  minLength = 1,
  maxLength = 200
): ValidationResult<string> {
  if (typeof value !== "string") {
    return {
      valid: false,
      errors: [`${fieldName} must be a string`],
    };
  }

  const normalized = value.trim();

  if (normalized.length < minLength) {
    return {
      valid: false,
      errors: [`${fieldName} is too short`],
    };
  }

  if (normalized.length > maxLength) {
    return {
      valid: false,
      errors: [`${fieldName} is too long`],
    };
  }

  return {
    valid: true,
    data: normalized,
    errors: [],
  };
}

export function validateEmail(
  value: unknown
): ValidationResult<string> {
  if (typeof value !== "string") {
    return {
      valid: false,
      errors: ["Email must be a string"],
    };
  }

  const email = value.trim().toLowerCase();

  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return {
      valid: false,
      errors: ["Invalid email address"],
    };
  }

  return {
    valid: true,
    data: email,
    errors: [],
  };
}

export function validateJsonObject(
  value: unknown
): ValidationResult<Record<string, unknown>> {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value)
  ) {
    return {
      valid: false,
      errors: ["Request body must be a JSON object"],
    };
  }

  return {
    valid: true,
    data: value as Record<string, unknown>,
    errors: [],
  };
}
