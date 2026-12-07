import type { IAuthRepo } from "../repo/auth_repo";
import type { RegisterRequestEntity } from "../entity/register_request_entity";
import type { ApiResponse } from "../../../../types/api_response";
import type { UseCase } from "../../../../usecase/usecase";

export class RegisterUseCase implements UseCase<
  RegisterRequestEntity,
  ApiResponse<void>
> {
  private readonly authRepo: IAuthRepo;
  constructor(authRepo: IAuthRepo) {
    this.authRepo = authRepo;
  }

  async execute(request: RegisterRequestEntity): Promise<ApiResponse<void>> {
    return this.authRepo.register(request);
  }
}
