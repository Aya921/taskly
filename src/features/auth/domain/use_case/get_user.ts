import type { UseCase } from "../../../../usecase/usecase";
import type { ApiResponse } from "../../../../types/api_response";
import type { IAuthRepo } from "../repo/auth_repo";
import type { UserEntity } from "../entity/user_entity";

export class GetUserUseCase implements UseCase<void, ApiResponse<UserEntity>> {
  private readonly authRepo: IAuthRepo;
  constructor(authRepo: IAuthRepo) {
    this.authRepo = authRepo;
  }
  async execute(): Promise<ApiResponse<UserEntity>> {
    return this.authRepo.getUserData();
  }
}
