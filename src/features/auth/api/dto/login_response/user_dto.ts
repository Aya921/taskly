import type { AppMetadataDTO } from "./app_metadata_dto";
import type { UserMetadataDTO } from "./user_metadata_dto";
import type { IdentityDTO } from "./identity_dto";

export interface UserDTO {
    id: string;
    aud: string;
    role: string;
    email: string;
    email_confirmed_at: string | null;
    phone: string;
    confirmed_at: string | null;
    last_sign_in_at: string | null;
    app_metadata: AppMetadataDTO;
    user_metadata: UserMetadataDTO;
    identities: IdentityDTO[];
    created_at: string;
    updated_at: string;
    is_anonymous: boolean;
  }