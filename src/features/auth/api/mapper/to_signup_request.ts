import type { RegisterRequestEntity } from "../../domain/entity/register_request_entity";
import type { SignupRequestDto } from "../dto/signup_request_dto";

export const toSignupBody = (req: RegisterRequestEntity): SignupRequestDto => ({
  email: req.email,
  password: req.password,
  data: { name: req.name, jobTitle: req.jobTitle },
});
