import { refreshTokenUseCase } from "../di/auth_di";
import type { LoginResponseEntity } from "../features/auth/domain/entity/login_response";
import { getToken } from "../utils/get_token";
import { shouldRefreshToken } from "../utils/should_refresh_token";
import { authEvents } from "./auth_event";

let refreshPromise: Promise<LoginResponseEntity> | null = null;

async function doRefreshToken(): Promise<LoginResponseEntity> {

  const token = getToken();
  if (!token) {
  
    authEvents.signout();
    throw new Error("Unauthorized");
  }

  const refreshResponse = await refreshTokenUseCase.execute(
    token.refresh_token,
  );
  // the error can be from network so it should not logout user
  if (!refreshResponse.success) {
    if (refreshResponse.status == 401 || refreshResponse.status == 400)
      authEvents.signout();
    throw new Error(refreshResponse.error);
  }

  const newSessionToken = refreshResponse.data as LoginResponseEntity;
  const storage = sessionStorage.getItem("loginResponse")
    ? sessionStorage
    : localStorage;
  storage.setItem("loginResponse", JSON.stringify(newSessionToken));
  return newSessionToken;
}

// handle if the more than requests are made at the same time then they should wait for the response
export function refreshToken(): Promise<LoginResponseEntity> {
  if (refreshPromise != null) return refreshPromise;
  refreshPromise = doRefreshToken().finally(() => (refreshPromise = null));
  return refreshPromise;
}

export function createApiHeaders(init?: HeadersInit): Headers {
  const headers = new Headers(init);
  headers.set("Content-Type", "application/json");
  headers.set("apikey", import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);
  return headers;
}

export async function fetchRequestWrapper(
  url: string,
  options: RequestInit,
): Promise<Response> {
  // check if the token is expired or not

  let token = getToken();

  if (!token) {
    authEvents.signout();
    throw new Error("Unauthorized"); // handle it with try and catch
  }

  if (shouldRefreshToken(token.expires_at)) {
    const newToken = await refreshToken();
    if (newToken) token = newToken;
  }
  const headers = createApiHeaders(options.headers);
  headers.set("Authorization", `Bearer ${token.access_token}`);
  let response = await fetch(url, {
    ...options,
    headers,
  });
  if (response.status === 401) {
    const newToken = await refreshToken();
    if (newToken) token = newToken;
    headers.set("Authorization", `Bearer ${token.access_token}`);
    response = await fetch(url, {
      ...options,
      headers,
    });
    if (response.status === 401) authEvents.signout();
  }
  return response;
}
