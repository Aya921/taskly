import type { UserEntity } from "./user_entity";
export type LoginResponseEntity= {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    expires_at: number;
    token_type: string;
    user: UserEntity;
  }
  
 