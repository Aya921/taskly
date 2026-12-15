import type { ApiResponse } from "../../../../types/api_response";
import type { UseCase } from "../../../../usecase/usecase";
import type { ResetPasswordRequestEntity } from "../entity/reset_password_request_entity";
import type { IAuthRepo } from "../repo/auth_repo";

export class ResetPasswordUseCase implements UseCase<
  ResetPasswordRequestEntity,
  ApiResponse<void>
> {
  private readonly authRepo: IAuthRepo;
  constructor(authRepo: IAuthRepo) {
    this.authRepo = authRepo;
  }

  async execute(
    request: ResetPasswordRequestEntity,
  ): Promise<ApiResponse<void>> {
    return this.authRepo.resetPassword(request);
  }
}
