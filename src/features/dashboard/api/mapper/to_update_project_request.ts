import type { UpdateProjectRequestEntity } from "../../domain/entity/update_project_request_entity";
import type { UpdateProjectRequestDTO } from "../dto/update_project_request_dto";

export const toUpdateProjectRequest = (
  req: UpdateProjectRequestEntity,
): UpdateProjectRequestDTO => ({
  name: req.name,
  description: req.description,
});
