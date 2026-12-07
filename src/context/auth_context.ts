import { createContext } from "react";
import type { LoginResponseEntity } from "../features/auth/domain/entity/login_response";
import type { UserEntity } from "../features/auth/domain/entity/user_entity";
import type { UserStatusTypes } from "../types/user_status_types";
export type TAuthContext = {
  userData: UserEntity | null;
  status: UserStatusTypes;
  handleSetUserData: (userData: UserEntity | null) => void;
  restoreUserData: () => void;
  handleSetLoginResponse: (
    loginResponse: LoginResponseEntity | null,
    rememberMe: boolean,
  ) => void;

  logout: () => void;
};

export const AuthContext = createContext<TAuthContext | null>(null);
