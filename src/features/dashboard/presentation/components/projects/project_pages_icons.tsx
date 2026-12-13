type ProjectPagesIconsProps = {
    icon: React.ReactNode;
    label: string;
    onClick: () => void;
}

export function ProjectPagesIcons({ icon, label, onClick }: Readonly<ProjectPagesIconsProps>) {
    return (
        <button className=" cursor-pointer flex items-center justify-center gap-1 " onClick={onClick}>
        {icon}
        <p className="text-micro text-primary-default">{label}</p>
      </button>
    )

}