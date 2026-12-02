import type { UserEntity } from "../../domain/entity/user_entity";
import type { UserDTO } from "../dto/login_response/user_dto";

export const toUserEntity=(responseDto:UserDTO):UserEntity=>{
    return{
        id: responseDto.id,
        email: responseDto.email,
        name: responseDto.user_metadata.name,
        jobTitle: responseDto.user_metadata.jobTitle,
    }
}