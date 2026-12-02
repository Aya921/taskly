import { useCallback, useMemo, useState } from "react";
import type { LoginResponseEntity } from "../features/auth/domain/entity/login_response";
import { AuthContext } from "./auth_context";
import { useNavigate } from "react-router";
import { RoutesName } from "../routes/routes_name";

function readSession(): LoginResponseEntity | null {
  const raw =
    localStorage.getItem("loginResponse") ??
    sessionStorage.getItem("loginResponse");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    localStorage.removeItem("loginResponse");
    sessionStorage.removeItem("loginResponse");
    return null;
  }
}

export function AuthProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const navigate = useNavigate();

  const [loginResponse, setLoginResponse] =
    useState<LoginResponseEntity | null>(() => {
      return readSession();
    });

  const handleSetLoginResponse = useCallback(
    (loginResponse: LoginResponseEntity | null, rememberMe: boolean) => {
      if (!loginResponse) return;
      localStorage.removeItem("loginResponse");
      sessionStorage.removeItem("loginResponse");

      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem("loginResponse", JSON.stringify(loginResponse));

      setLoginResponse(loginResponse);
    },
    [],
  );

  const logout = useCallback(() => {
    localStorage.removeItem("loginResponse");
    sessionStorage.removeItem("loginResponse");
    setLoginResponse(null);
   
    void navigate(RoutesName.login);
  }, [navigate]);

  const syncStorage = useCallback(() => {
    setLoginResponse(readSession());
  }, []);

  const value = useMemo(() => {
    return {
      loginResponse,
      handleSetLoginResponse,
      logout,
      syncStorage,
    };
  }, [loginResponse, handleSetLoginResponse, logout, syncStorage]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
