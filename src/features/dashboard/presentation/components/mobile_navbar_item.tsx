type MobileNavbarItemProps = {
    Icon: React.ElementType;
    label: string;
}


export function MobileNavbarItem({Icon,label}:MobileNavbarItemProps) {
    return(
        <div className="flex flex-col gap-[2px] items-center justify-center">
        <Icon  className="w-[20px] h-[20px]"/>
        <span className="text-micro-2 text-palette-005">{label}</span>

      </div>
    )
}