import type { RegisterRequestEntity } from "../../domain/entity/register_request_entity";
import type { ApiResponse } from "../../../../types/api_response";
export interface IAuthDataSource {
    register(request: RegisterRequestEntity): Promise<ApiResponse<void>>;
}