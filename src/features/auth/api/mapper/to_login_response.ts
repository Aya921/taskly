import type { LoginResponseEntity } from "../../domain/entity/login_response";
import type { LoginResponseDTO } from "../dto/login_response/login_response_dto";

export const toLoginResponse=(responseDto:LoginResponseDTO):LoginResponseEntity=>{
    return{
        access_token: responseDto.access_token,
        refresh_token: responseDto.refresh_token,
        expires_in: responseDto.expires_in,
        expires_at: responseDto.expires_at,
        token_type: responseDto.token_type,
        user: {
            id: responseDto.user.id,
            email: responseDto.user.email,
            name: responseDto.user.user_metadata.name,
            jobTitle: responseDto.user.user_metadata.jobTitle,
        },
    }
}