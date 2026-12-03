import { useCallback, useEffect, useMemo, useState } from "react";
import type { LoginResponseEntity } from "../features/auth/domain/entity/login_response";
import { AuthContext } from "./auth_context";
import { Outlet, useNavigate } from "react-router";
import { RoutesName } from "../routes/routes_name";
import { authEvents } from "../data/auth_event";
import type { UserEntity } from "../features/auth/domain/entity/user_entity";

// function readSession(): LoginResponseEntity | null {
//   const raw =
//     localStorage.getItem("loginResponse") ??
//     sessionStorage.getItem("loginResponse");
//   if (!raw) return null;
//   try {
//     return JSON.parse(raw);
//   } catch {
//     localStorage.removeItem("loginResponse");
//     sessionStorage.removeItem("loginResponse");
//     return null;
//   }
// }

export function AuthProvider() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<UserEntity | null>(null);
  const handleSetUserData = useCallback((userData: UserEntity | null) => {
    setUserData(userData);
  }, []);

  const handleSetLoginResponse = useCallback(
    (loginResponse: LoginResponseEntity | null, rememberMe: boolean) => {
      if (!loginResponse) return;
      localStorage.removeItem("loginResponse");
      sessionStorage.removeItem("loginResponse");

      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem("loginResponse", JSON.stringify(loginResponse));

      void navigate(RoutesName.projects);
    },
    [navigate],
  );

  const logout = useCallback(() => {
    localStorage.removeItem("loginResponse");
    sessionStorage.removeItem("loginResponse");
    setUserData(null);

    void navigate(RoutesName.login);
  }, [navigate]);

  useEffect(() => {
    authEvents.setSignOutHandler(logout);
    return () => authEvents.setSignOutHandler(null);
  }, [logout]);

  const value = useMemo(() => {
    return {
      handleSetLoginResponse,
      userData,
      handleSetUserData,
      logout,
    };
  }, [handleSetLoginResponse, logout, userData, handleSetUserData]);

  return (
    <AuthContext.Provider value={value}>
      <Outlet />
    </AuthContext.Provider>
  );
}
