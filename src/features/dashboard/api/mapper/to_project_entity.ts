import type { ProjectEntity } from "../../domain/entity/project_entity";
import type { ProjectDTO } from "../dto/project_dto";

export const toProjectEntity = (dto: ProjectDTO): ProjectEntity => ({
  id: dto.id,
  name: dto.name,
  description: dto.description,
  createdBy: dto.created_by,
  createdAt: dto.created_at,
  updatedAt: dto.updated_at,
  role: dto.role,
});
