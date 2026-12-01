import type { RegisterRequestEntity } from "../../domain/entity/register_request_entity";
import type { ApiResponse } from "../../../../types/api_response";
import type { LoginRequestEntity } from "../../domain/entity/login_request_entity";
export interface IAuthDataSource {
  register(request: RegisterRequestEntity): Promise<ApiResponse<void>>;
  login(request: LoginRequestEntity): Promise<ApiResponse<void>>;
}
