import type { UseCase } from "../../../../usecase/usecase";
import type { ApiResponse } from "../../../../types/api_response";
import type { IAuthRepo } from "../repo/auth_repo";
import type { LoginResponseEntity } from "../entity/login_response";

export class RefreshTokenUseCase implements UseCase<
  string,
  ApiResponse<LoginResponseEntity>
> {
  private readonly authRepo: IAuthRepo;
  constructor(authRepo: IAuthRepo) {
    this.authRepo = authRepo;
  }
  async execute(request: string): Promise<ApiResponse<LoginResponseEntity>> {
    return this.authRepo.refresh(request);
  }
}
