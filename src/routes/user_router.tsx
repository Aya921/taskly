import { useEffect, useState } from "react";
import { getUserDataUseCase } from "../di/auth_di";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router";
import { useAuth } from "../hooks/use_auth";
import { toast } from "sonner";
import { RoutesName } from "./routes_name";
import { LoadingState } from "../shared/components/states/loading_state";

export function UserRouter() {
  // preRequested: User is Logged In
  //try to get his data from the database
  // if that data is not found then redirect to login again
  // if found go to dashboard
  const [isLoading,setIsLoading]=useState<boolean>(true);
  const {handleSetUserData,userData}=useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    
    const getUserData = async () => {
      try {
        const response = await getUserDataUseCase.execute();
        if (response.success) {
          
          handleSetUserData(response.data??null);
        } else {
          toast.error("Couldn't get user data. Please try again.");
          
        }
      } catch  {
        toast.error("Couldn't get user data. Please try again.");
       
      }
      finally{
        setIsLoading(false);
      }
    };
    void getUserData();
  }, [handleSetUserData, navigate]);
  if(isLoading) return <LoadingState />;
  if(!userData) return <Navigate to={RoutesName.login} replace state={{ from: location }} />;
  return <Outlet />;
}
