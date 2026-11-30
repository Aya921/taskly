import type { RegisterRequestEntity } from "../entity/register_request_entity";
import type { ApiResponse } from "../../../../types/api_response";

export interface IAuthRepo {
    register(request: RegisterRequestEntity): Promise<ApiResponse<void>>;
}