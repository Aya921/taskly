import { createContext } from "react";
import type { LoginResponseEntity } from "../features/auth/domain/entity/login_response";
export type TAuthContext={
    loginResponse:LoginResponseEntity|null,
    handleSetLoginResponse:(loginResponse:LoginResponseEntity|null,rememberMe:boolean)=>void,
  
   
    logout:()=>void,
}

export const AuthContext=createContext<TAuthContext|null>(null)