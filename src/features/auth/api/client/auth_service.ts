import type { SignupRequestDto } from "../dto/signup_request_dto";

export class AuthService  {
    async register(req:SignupRequestDto){

      return  fetch(`${import.meta.env.VITE_SUPABASE_URL}/auth/v1/signup`,{
            method:'POST',
            body:JSON.stringify(req),
            headers:{
                'Content-Type':'application/json',
                'apikey':import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
                'Authorization':`Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
            },
          
        })
       
    }

}