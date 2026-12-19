import type { ProjectMemberEntity } from "../../domain/entity/project_member_entity";
import type { ProjectMemberDTO } from "../dto/project_member_dto";

export const toProjectMemberEntity = (
  dto: ProjectMemberDTO,
): ProjectMemberEntity => ({
  id: dto.id,
  projectId: dto.project_id,
  userId: dto.user_id,
  name: dto.name,
  email: dto.email,
  role: dto.role,
});
