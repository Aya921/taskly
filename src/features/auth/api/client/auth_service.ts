import {
  createApiHeaders,
  fetchRequestWrapper,
} from "../../../../data/fetch_request_wrapper";
import { RoutesName } from "../../../../routes/routes_name";
import type { ForgetPasswordRequestEntity } from "../../domain/entity/forget_password_request_entity";
import type { LoginRequestEntity } from "../../domain/entity/login_request_entity";
import type { ResetPasswordRequestEntity } from "../../domain/entity/reset_password_request_entity";
import { RECOVERY_TOKEN_KEY } from "../../constants/recovery_token";
import type { SignupRequestDTO } from "../dto/signup_request_dto";

export class AuthService {
  async register(req: SignupRequestDTO) {
    return fetch(`${import.meta.env.VITE_SUPABASE_URL}/auth/v1/signup`, {
      method: "POST",
      body: JSON.stringify(req),
      headers: createApiHeaders({
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
      }),
    });
  }

  async login(req: LoginRequestEntity) {
    return fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/token?grant_type=password`,
      {
        method: "POST",
        body: JSON.stringify(req),
        headers: createApiHeaders({
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        }),
      },
    );
  }

  async forgetPassword(req: ForgetPasswordRequestEntity) {
    const redirectTo = encodeURIComponent(
      `${window.location.origin}/${RoutesName.resetPassword}`,
    );

    return fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/recover?redirect_to=${redirectTo}`,
      {
        method: "POST",
        body: JSON.stringify(req),
        headers: createApiHeaders({
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        }),
      },
    );
  }

  async resetPassword(req: ResetPasswordRequestEntity) {
    const accessToken = sessionStorage.getItem(RECOVERY_TOKEN_KEY);

    return fetch(`${import.meta.env.VITE_SUPABASE_URL}/auth/v1/user`, {
      method: "PUT",
      body: JSON.stringify({ password: req.password }),
      headers: createApiHeaders({
        Authorization: `Bearer ${accessToken}`,
      }),
    });
  }

  async refresh(refreshToken: string) {
    return fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`,
      {
        method: "POST",
        headers: createApiHeaders(),
        body: JSON.stringify({ refresh_token: refreshToken }),
      },
    );
  }

  async getUserData() {
    return fetchRequestWrapper(
      `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/user`,
      {
        method: "GET",
      },
    );
  }

  async logout() {
    return fetchRequestWrapper(
      `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/logout`,
      {
        method: "POST",
      },
    );
  }
}
