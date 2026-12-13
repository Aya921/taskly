import type { ApiResponse } from "../types/api_response";

const FAILURE_KEYS = ["msg", "error_description", "message", "error"] as const;
export async function readJsonSafe(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export function extractFailure(data: unknown, fallback: string) {
  if (data && typeof data == "object") {
    const record = data as Record<string, unknown>;
    for (const key of FAILURE_KEYS) {
      const value = record[key];
      if (typeof value == "string" && value.length > 0) {
        return value;
      }
    }
  }
  return fallback;
}

export function failure(error: string, status?: number) {
  return {
    success: false,
    error,
    status,
  };
}

export async function executeRequest<T>({
  callback,
  fallbackError,
  mapSuccess,
  requireBody,
}: {
  callback: () => Promise<Response>;
  fallbackError: string;
  mapSuccess: (data: unknown) => T;
  requireBody: boolean;
}): Promise<ApiResponse<T>> {
  try {
    const response = await callback();
    const data = await readJsonSafe(response);
    
    if (!response.ok) {
      return failure(extractFailure(data, fallbackError), response.status);
    }
    if (requireBody && !data) {
      return failure("Invalid response body", response.status);
    }
    try {
      
      return { success: true, data: mapSuccess(data) };
    } catch {
      return failure("Unexpected response format", response.status);
    }
  } catch (e) {
    
    return failure(e instanceof Error ? e.message : "Unknown error");
  }
}
