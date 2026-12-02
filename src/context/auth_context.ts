import { createContext } from "react";
import type { LoginResponseEntity } from "../features/auth/domain/entity/login_response";
import type { UserEntity } from "../features/auth/domain/entity/user_entity";
export type TAuthContext = {
  userData: UserEntity | null;
  handleSetUserData: (userData: UserEntity | null) => void;
  handleSetLoginResponse: (
    loginResponse: LoginResponseEntity | null,
    rememberMe: boolean,
  ) => void;


  logout: () => void;
};

export const AuthContext = createContext<TAuthContext | null>(null);
