import type { LoginResponseEntity } from "../features/auth/domain/entity/login_response";

const KEY = "loginResponse";

export function getToken(): LoginResponseEntity | null {
  const token = sessionStorage.getItem(KEY) ?? localStorage.getItem(KEY);
  if (!token) return null;

  try {
    const parsed = JSON.parse(token) as Partial<LoginResponseEntity> | null;

    if (
      typeof parsed?.access_token === "string" &&
      typeof parsed.refresh_token === "string"
    ) {
      return parsed as LoginResponseEntity;
    }
  } catch {
    // the parsing operation failed, so we remove the item from the storage
    sessionStorage.removeItem(KEY);
    localStorage.removeItem(KEY);
    return null;
  }
  return null;
}