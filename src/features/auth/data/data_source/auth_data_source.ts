import type { RegisterRequestEntity } from "../../domain/entity/register_request_entity";
import type { ApiResponse } from "../../../../types/api_response";
import type { LoginRequestEntity } from "../../domain/entity/login_request_entity";
import type { LoginResponseEntity } from "../../domain/entity/login_response";
import type { UserEntity } from "../../domain/entity/user_entity";
export interface IAuthDataSource {
  register(request: RegisterRequestEntity): Promise<ApiResponse<void>>;
  login(request: LoginRequestEntity): Promise<ApiResponse<LoginResponseEntity>>;
  refresh(refreshToken: string): Promise<ApiResponse<LoginResponseEntity>>;
  getUserData(): Promise<ApiResponse<UserEntity>>;
  logout(): Promise<ApiResponse<void>>;
}
