import { fetchRequestWrapper } from "../../../../data/fetch_request_wrapper";
import type { LoginRequestEntity } from "../../domain/entity/login_request_entity";
import type { SignupRequestDTO } from "../dto/signup_request_dto";

export class AuthService {
  async register(req: SignupRequestDTO) {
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

  async refresh(refreshToken: string) {
    return fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        },
        body: JSON.stringify({ refresh_token: refreshToken }),
      },
    );
  }

  async getUserData() {
    return fetchRequestWrapper(
      `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/user`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        },
      },
    );
  }
}
