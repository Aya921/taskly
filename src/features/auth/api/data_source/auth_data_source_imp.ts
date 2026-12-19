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
import { executeRequest } from "../../../../utils/handle_api";
import type { ForgetPasswordRequestEntity } from "../../domain/entity/forget_password_request_entity";
import type { ResetPasswordRequestEntity } from "../../domain/entity/reset_password_request_entity";

export class AuthDataSourceImp implements IAuthDataSource {
  private readonly authService: AuthService;
  constructor(authService: AuthService) {
    this.authService = authService;
  }

  async register(request: RegisterRequestEntity): Promise<ApiResponse<void>> {
    return executeRequest({
      callback: () => this.authService.register(toSignupBody(request)),
      fallbackError: "Signup failed",
      mapSuccess: () => undefined,
      requireBody: false,
    });
  }

  async login(
    request: LoginRequestEntity,
  ): Promise<ApiResponse<LoginResponseEntity>> {
    return executeRequest({
      callback: () => this.authService.login(request),
      fallbackError: "Login failed",
      mapSuccess: (data) => toLoginResponse(data as LoginResponseDTO),
      requireBody: true,
    });
  }

  async forgetPassword(
    request: ForgetPasswordRequestEntity,
  ): Promise<ApiResponse<void>> {
    return executeRequest({
      callback: () => this.authService.forgetPassword(request),
      fallbackError: "Failed to send reset link",
      mapSuccess: () => undefined,
      requireBody: false,
    });
  }

  async resetPassword(
    request: ResetPasswordRequestEntity,
  ): Promise<ApiResponse<void>> {
    return executeRequest({
      callback: () => this.authService.resetPassword(request),
      fallbackError: "Failed to update password",
      mapSuccess: () => undefined,
      requireBody: false,
    });
  }

  async refresh(
    refreshToken: string,
  ): Promise<ApiResponse<LoginResponseEntity>> {
    return executeRequest({
      callback: () => this.authService.refresh(refreshToken),
      fallbackError: "Refresh failed",
      mapSuccess: (data) => toLoginResponse(data as LoginResponseDTO),
      requireBody: true,
    });
  }

  async getUserData(): Promise<ApiResponse<UserEntity>> {
    return executeRequest({
      callback: () => this.authService.getUserData(),
      fallbackError: "Get user data failed",
      mapSuccess: (data) => toUserEntity(data as UserDTO),
      requireBody: true,
    });
  }

  async logout(): Promise<ApiResponse<void>> {
    return executeRequest({
      callback: () => this.authService.logout(),
      fallbackError: "Logout failed",
      mapSuccess: () => undefined,
      requireBody: false,
    });
  }
}
