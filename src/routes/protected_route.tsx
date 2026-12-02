import { toast } from "sonner";
import { refreshToken } from "../data/fetch_request_wrapper";
import { useAuth } from "../hooks/use_auth";
import { getToken } from "../utils/get_token";
import { shouldRefreshToken } from "../utils/should_refresh_token";
import { useState, useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { RoutesName } from "./routes_name";


export function ProtectedRoute() {
    const location = useLocation();
    const {loginResponse,logout,syncStorage}=useAuth()

    // check if the user is logged in or not
    // get the token
    // check if the token is expired or not
    // if the token is expired then refresh the token
    // if the token is not expired then continue

    const [isChecking,setIsChecking]=useState<boolean>(()=>{
        const token=getToken();
        return !! token && shouldRefreshToken(token.expires_at)// mean that the token 

    })

    useEffect(()=>{
        if(!isChecking) return;
        const refreshTokenHandler=async()=>{
           try{
            await refreshToken(logout)
            syncStorage()
           }
           catch{
            toast.error(
                getToken()
                  ? "Couldn't refresh your session. Check your connection."
                  : "Your session expired. Please login again.",
              );
           }
           finally{
            setIsChecking(false)
           }
        }
       void refreshTokenHandler()



    },[isChecking,syncStorage,logout])

    if (isChecking) return <div>Loading...</div>; 
    if (!loginResponse) {
        return <Navigate to={RoutesName.login} replace state={{ from: location }} />;
      }
      return <Outlet />;
}