import type { IAuthRepo } from "../../domain/repo/auth_repo";
import type { IAuthDataSource } from "../data_source/auth_data_source";
import type { RegisterRequestEntity } from "../../domain/entity/register_request_entity";
import type { ApiResponse } from "../../../../types/api_response";
import type { LoginRequestEntity } from "../../domain/entity/login_request_entity";
import type { LoginResponseEntity } from "../../domain/entity/login_response";
import type { UserEntity } from "../../domain/entity/user_entity";
import type { ForgetPasswordRequestEntity } from "../../domain/entity/forget_password_request_entity";
import type { ResetPasswordRequestEntity } from "../../domain/entity/reset_password_request_entity";
export class AuthRepoImp implements IAuthRepo {
  private readonly authDataSource: IAuthDataSource;
  constructor(authDataSource: IAuthDataSource) {
    this.authDataSource = authDataSource;
  }
  register(request: RegisterRequestEntity): Promise<ApiResponse<void>> {
    return this.authDataSource.register(request);
  }
  login(
    request: LoginRequestEntity,
  ): Promise<ApiResponse<LoginResponseEntity>> {
    return this.authDataSource.login(request);
  }
  forgetPassword(
    request: ForgetPasswordRequestEntity,
  ): Promise<ApiResponse<void>> {
    return this.authDataSource.forgetPassword(request);
  }
  resetPassword(
    request: ResetPasswordRequestEntity,
  ): Promise<ApiResponse<void>> {
    return this.authDataSource.resetPassword(request);
  }
  refresh(refreshToken: string): Promise<ApiResponse<LoginResponseEntity>> {
    return this.authDataSource.refresh(refreshToken);
  }
  getUserData(): Promise<ApiResponse<UserEntity>> {
    return this.authDataSource.getUserData();
  }
  logout(): Promise<ApiResponse<void>> {
    return this.authDataSource.logout();
  }
}
