import type { UseCase } from "../../../../usecase/usecase";
import type { LoginRequestEntity } from "../entity/login_request_entity";
import type { ApiResponse } from "../../../../types/api_response";
import type { IAuthRepo } from "../repo/auth_repo";

export class LoginUseCase implements UseCase<
  LoginRequestEntity,
  ApiResponse<void>
> {
  private readonly authRepo: IAuthRepo;
  constructor(authRepo: IAuthRepo) {
    this.authRepo = authRepo;
  }
  async execute(request: LoginRequestEntity): Promise<ApiResponse<void>> {
    return this.authRepo.login(request);
  }
}
