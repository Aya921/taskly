import type { IdentityDataDTO } from "./identity_data";
export interface IdentityDTO {
    identity_id: string;
    id: string;
    user_id: string;
    identity_data: IdentityDataDTO;
    provider: string;
    last_sign_in_at: string;
    created_at: string;
    updated_at: string;
    email: string;
  }