import type { RegisterRequestEntity } from "../entity/register_request_entity";
import type { ApiResponse } from "../../../../types/api_response";
import type { LoginRequestEntity } from "../entity/login_request_entity";
import type { LoginResponseEntity } from "../entity/login_response";

export interface IAuthRepo {
  register(request: RegisterRequestEntity): Promise<ApiResponse<void>>;
  login(request: LoginRequestEntity): Promise<ApiResponse<LoginResponseEntity>>;
  refresh(refreshToken: string): Promise<ApiResponse<LoginResponseEntity>>;
}
