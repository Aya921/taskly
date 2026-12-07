import { useCallback, useEffect, useMemo, useState } from "react";
import type { LoginResponseEntity } from "../features/auth/domain/entity/login_response";
import { AuthContext } from "./auth_context";
import { Outlet, useNavigate } from "react-router";
import { RoutesName } from "../routes/routes_name";
import { authEvents } from "../data/auth_event";
import type { UserEntity } from "../features/auth/domain/entity/user_entity";
import type { UserStatusTypes } from "../types/user_status_types";
import { getUserDataUseCase } from "../di/auth_di";
import type { ApiResponse } from "../types/api_response";

const hasStoredSession = () =>
  Boolean(
    localStorage.getItem("loginResponse") ||
    sessionStorage.getItem("loginResponse"),
  );

function resolveAuthResult(response: ApiResponse<UserEntity>): {
  status: UserStatusTypes;
  user: UserEntity | null;
} {
  if (!response.success) {
    const isRetryable =
      response.status === undefined ||
      response.status === 429 ||
      response.status >= 500;

    return isRetryable
      ? { status: "error", user: null }
      : { status: "unauthenticated", user: null };
  }

  if (!response.data) return { status: "error", user: null };

  return { status: "authenticated", user: response.data };
}

export function AuthProvider() {
  const navigate = useNavigate();

  const [status, setStatus] = useState<UserStatusTypes>(() =>
    hasStoredSession() ? "loading" : "unauthenticated",
  );
  const [userData, setUserData] = useState<UserEntity | null>(null);

  const handleSetUserData = useCallback((userData: UserEntity | null) => {
    setUserData(userData);
  }, []);

  useEffect(() => {
    if (!hasStoredSession()) return;

    let cancelled = false;

    void (async () => {
      const response = await getUserDataUseCase.execute();
      if (cancelled) return;

      const result = resolveAuthResult(response);
      setUserData(result.user);
      setStatus(result.status);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const restoreUserData = useCallback(async () => {
    if (!hasStoredSession()) {
      setUserData(null);
      setStatus("unauthenticated");
      return;
    }

    setStatus("loading");
    const response = await getUserDataUseCase.execute();

    const result = resolveAuthResult(response);
    setUserData(result.user);
    setStatus(result.status);
  }, []);

  const handleSetLoginResponse = useCallback(
    async (loginResponse: LoginResponseEntity | null, rememberMe: boolean) => {
      if (!loginResponse) return;
      localStorage.removeItem("loginResponse");
      sessionStorage.removeItem("loginResponse");

      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem("loginResponse", JSON.stringify(loginResponse));

      await restoreUserData();
      void navigate(RoutesName.projects);
    },
    [navigate, restoreUserData],
  );

  const logout = useCallback(() => {
    localStorage.removeItem("loginResponse");
    sessionStorage.removeItem("loginResponse");
    setUserData(null);
    setStatus("unauthenticated");

    void navigate(RoutesName.login);
  }, [navigate]);

  useEffect(() => {
    authEvents.setSignOutHandler(logout);
    return () => authEvents.setSignOutHandler(null);
  }, [logout]);

  const value = useMemo(
    () => ({
      handleSetLoginResponse,
      userData,
      handleSetUserData,
      logout,
      status,
      restoreUserData,
    }),
    [
      handleSetLoginResponse,
      logout,
      userData,
      handleSetUserData,
      status,
      restoreUserData,
    ],
  );

  return (
    <AuthContext.Provider value={value}>
      <Outlet />
    </AuthContext.Provider>
  );
}
