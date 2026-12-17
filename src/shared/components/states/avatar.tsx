import { getInitialLetter } from "../../../utils/get_initial_letter";

type AvatarProps = {
    name: string;
    className?: string;
}
export function Avatar({ name, className }: Readonly<AvatarProps>) {
    return(
        <div className={`flex items-center justify-center rounded-[8px]   ${className}`}>
          {getInitialLetter(name || "")}
        </div>
    )
}