import type { LoginResponseEntity } from "../features/auth/domain/entity/login_response";

export function getToken(): LoginResponseEntity | null {
  const token =
    sessionStorage.getItem("loginResponse") ??
    localStorage.getItem("loginResponse");
  if (!token) return null;
  else return JSON.parse(token);
}
