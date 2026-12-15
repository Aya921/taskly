import type { RegisterRequestEntity } from "../entity/register_request_entity";
import type { ApiResponse } from "../../../../types/api_response";
import type { LoginRequestEntity } from "../entity/login_request_entity";
import type { LoginResponseEntity } from "../entity/login_response";
import type { UserEntity } from "../entity/user_entity";
import type { ForgetPasswordRequestEntity } from "../entity/forget_password_request_entity";
import type { ResetPasswordRequestEntity } from "../entity/reset_password_request_entity";

export interface IAuthRepo {
  register(request: RegisterRequestEntity): Promise<ApiResponse<void>>;
  login(request: LoginRequestEntity): Promise<ApiResponse<LoginResponseEntity>>;
  forgetPassword(
    request: ForgetPasswordRequestEntity,
  ): Promise<ApiResponse<void>>;
  resetPassword(
    request: ResetPasswordRequestEntity,
  ): Promise<ApiResponse<void>>;
  refresh(refreshToken: string): Promise<ApiResponse<LoginResponseEntity>>;
  getUserData(): Promise<ApiResponse<UserEntity>>;
  logout(): Promise<ApiResponse<void>>;
}
