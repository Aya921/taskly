import type { CreateProjectRequestEntity } from "../../domain/entity/create_project_request_entity";
import type { CreateProjectRequestDTO } from "../dto/create_project_request_dto";

export const toCreateProjectRequest = (
  req: CreateProjectRequestEntity,
): CreateProjectRequestDTO => ({
  name: req.name,
  description: req.description,
});
