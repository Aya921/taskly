import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { RoutesName } from "../../../../routes/routes_name";
import { RECOVERY_TOKEN_KEY } from "../../constants/recovery_token";

export const useRecoveryToken = () => {
  const { hash, pathname } = useLocation();
  const navigate = useNavigate();

  const [token] = useState(() => {
    const params = new URLSearchParams(hash.slice(1));

    const fromURL =
      params.get("type") === "recovery" ? params.get("access_token") : null;
    return fromURL ?? sessionStorage.getItem(RECOVERY_TOKEN_KEY);
  });

  useEffect(() => {
    if (!token) {
      void navigate(RoutesName.forgetPassword);
      return;
    }
    sessionStorage.setItem(RECOVERY_TOKEN_KEY, token);
    if (hash) void navigate(pathname, { replace: true });
  }, [token, navigate, hash, pathname]);

  return token;
};
