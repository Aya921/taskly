import type { ApiResponse } from "../../../../types/api_response";
import type { UseCase } from "../../../../usecase/usecase";
import type { ForgetPasswordRequestEntity } from "../entity/forget_password_request_entity";
import type { IAuthRepo } from "../repo/auth_repo";

export class ForgetPasswordUseCase implements UseCase<
  ForgetPasswordRequestEntity,
  ApiResponse<void>
> {
  private readonly authRepo: IAuthRepo;
  constructor(authRepo: IAuthRepo) {
    this.authRepo = authRepo;
  }

  async execute(
    request: ForgetPasswordRequestEntity,
  ): Promise<ApiResponse<void>> {
    return this.authRepo.forgetPassword(request);
  }
}
