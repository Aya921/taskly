import type { ApiResponse } from "../../../../types/api_response";
import type { IAuthDataSource } from "../../data/data_source/auth_data_source";
import type { RegisterRequestEntity } from "../../domain/entity/register_request_entity";
import { AuthService } from "../client/auth_service";
import { toSignupBody } from "../mapper/to_signup_request";
import type { LoginRequestEntity } from "../../domain/entity/login_request_entity";

export class AuthDataSourceImp implements IAuthDataSource {
  private readonly authService: AuthService;
  constructor(authService: AuthService) {
    this.authService = authService;
  }

  async register(request: RegisterRequestEntity): Promise<ApiResponse<void>> {
    try {
      const response = await this.authService.register(toSignupBody(request));
      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error:
            data.msg ??
            data.error_description ??
            data.message ??
            "Signup failed",
        };
      }

      return { success: true };
    } catch (e) {
      return {
        success: false,
        error: e instanceof Error ? e.message : "Unknown error",
      };
    }
  }

  async login(request: LoginRequestEntity): Promise<ApiResponse<void>> {
    try {
      const response = await this.authService.login(request);
      const data = await response.json();
      if (!response.ok) {
        return {
          success: false,
          error:
            data.msg ??
            data.error_description ??
            data.message ??
            "Login failed",
        };
      }
      return { success: true };
    } catch (e) {
      return {
        success: false,
        error: e instanceof Error ? e.message : "Unknown error",
      };
    }
  }
}
