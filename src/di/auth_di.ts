import { AuthService } from "../features/auth/api/client/auth_service";
import { AuthDataSourceImp } from "../features/auth/api/data_source/auth_data_source_imp";
import { AuthRepoImp } from "../features/auth/data/repo/auth_repo_imp";
import { RegisterUseCase } from "../features/auth/domain/use_case/register_useCase";
import { LoginUseCase } from "../features/auth/domain/use_case/login_useCase";
import { RefreshTokenUseCase } from "../features/auth/domain/use_case/refresh_token_usecase";
import { GetUserUseCase } from "../features/auth/domain/use_case/get_user";
import { LogoutUseCase } from "../features/auth/domain/use_case/logout_useCase";
import { ForgetPasswordUseCase } from "../features/auth/domain/use_case/forget_password_useCase";
const apiService = new AuthService();
const authDataSourceImp = new AuthDataSourceImp(apiService);
const authRepoImp = new AuthRepoImp(authDataSourceImp);

export const registerUseCase = new RegisterUseCase(authRepoImp);
export const loginUseCase = new LoginUseCase(authRepoImp);
export const forgetPasswordUseCase = new ForgetPasswordUseCase(authRepoImp);
export const refreshTokenUseCase = new RefreshTokenUseCase(authRepoImp);
export const getUserDataUseCase = new GetUserUseCase(authRepoImp);
export const logoutUseCase = new LogoutUseCase(authRepoImp);
