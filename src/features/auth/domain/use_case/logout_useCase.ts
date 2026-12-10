import type { UseCase } from "../../../../usecase/usecase";
import type { ApiResponse } from "../../../../types/api_response";
import type { IAuthRepo } from "../repo/auth_repo";

export class LogoutUseCase implements UseCase<void, ApiResponse<void>> {
  private readonly authRepo: IAuthRepo;
  constructor(authRepo: IAuthRepo) {
    this.authRepo = authRepo;
  }
  async execute(): Promise<ApiResponse<void>> {
    return this.authRepo.logout();
  }
}
