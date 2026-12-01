import {  useState } from "react";
import type { LoginResponseEntity } from "../features/auth/domain/entity/login_response";
import { AuthContext } from "./auth_context";


export function AuthProvider({children}:{children:React.ReactNode}){

    const [loginResponse, setLoginResponse] = useState<LoginResponseEntity | null>(()=>{
        const loginResponse = localStorage.getItem('loginResponse') ?? sessionStorage.getItem('loginResponse');
        if(!loginResponse) return null;
        try {
            return JSON.parse(loginResponse);
          } catch {
            localStorage.removeItem('loginResponse');
            sessionStorage.removeItem('loginResponse');
            return null;
          }
    });
    
   


    const handleSetLoginResponse=(loginResponse:LoginResponseEntity|null,rememberMe:boolean)=>{
        if(!loginResponse) return;
        localStorage.removeItem('loginResponse');
        sessionStorage.removeItem('loginResponse');

        const storage = rememberMe ? localStorage : sessionStorage;
        storage.setItem('loginResponse', JSON.stringify(loginResponse));
        
        setLoginResponse(loginResponse);
    }

    const logout=()=>{
        localStorage.clear();
        sessionStorage.clear();
        setLoginResponse(null);
    }

    
    return(
        <AuthContext.Provider value={{loginResponse, handleSetLoginResponse,logout}}>
            {children}
        </AuthContext.Provider>
    )




}