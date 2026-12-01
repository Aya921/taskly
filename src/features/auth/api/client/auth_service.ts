import type { SignupRequestDto } from "../dto/signup_request_dto";
import type { LoginRequestEntity } from "../../domain/entity/login_request_entity";

export class AuthService {
  async register(req: SignupRequestDto) {
    return fetch(`${import.meta.env.VITE_SUPABASE_URL}/auth/v1/signup`, {
      method: "POST",
      body: JSON.stringify(req),
      headers: {
        "Content-Type": "application/json",
        apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        //TODO: ask about this authorization
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
      },
    });
  }

  async login(req: LoginRequestEntity) {
    return fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/token?grant_type=password`,
      {
        method: "POST",
        body: JSON.stringify(req),
        headers: {
          "Content-Type": "application/json",
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          //TODO: ask about this authorization
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
      },
    );
  }
}
