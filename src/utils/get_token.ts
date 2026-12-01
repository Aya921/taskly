import type { LoginResponseEntity } from "../features/auth/domain/entity/login_response";

export function getToken():LoginResponseEntity|null{
    const sessionToken=sessionStorage.getItem('loginResponse');
    if(!sessionToken) return null;
    else return JSON.parse(sessionToken);
    

}