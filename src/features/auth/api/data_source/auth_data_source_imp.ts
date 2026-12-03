import type { ApiResponse } from "../../../../types/api_response";
import type { IAuthDataSource } from "../../data/data_source/auth_data_source";
import type { RegisterRequestEntity } from "../../domain/entity/register_request_entity";
import { AuthService } from "../client/auth_service";
import { toSignupBody } from "../mapper/to_signup_request";
import type { LoginRequestEntity } from "../../domain/entity/login_request_entity";
import type { LoginResponseEntity } from "../../domain/entity/login_response";
import type { LoginResponseDTO } from "../dto/login_response/login_response_dto";
import { toLoginResponse } from "../../api/mapper/to_login_response";
import type { UserEntity } from "../../domain/entity/user_entity";
import { toUserEntity } from "../mapper/to_user_entity";
import type { UserDTO } from "../dto/login_response/user_dto";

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
          status: response.status,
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

  async login(
    request: LoginRequestEntity,
  ): Promise<ApiResponse<LoginResponseEntity>> {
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
      return { success: true, data: toLoginResponse(data as LoginResponseDTO) };
    } catch (e) {
      return {
        success: false,
        error: e instanceof Error ? e.message : "Unknown error",
      };
    }
  }
  async refresh(
    refreshToken: string,
  ): Promise<ApiResponse<LoginResponseEntity>> {
    try {
      const response = await this.authService.refresh(refreshToken);
      const data = await response.json();
      if (!response.ok) {
        return { success: false, error: data.error };
      }
      return { success: true, data: toLoginResponse(data as LoginResponseDTO) };
    } catch (e) {
      return {
        success: false,
        error: e instanceof Error ? e.message : "Unknown error",
      };
    }
  }

  async getUserData(): Promise<ApiResponse<UserEntity>> {
    try {
      const response = await this.authService.getUserData();
      const data = await response.json();
      return { success: true, data: toUserEntity(data as UserDTO) };
    } catch (e) {
      return {
        success: false,
        error: e instanceof Error ? e.message : "Unknown error",
      };
    }
  }
}
