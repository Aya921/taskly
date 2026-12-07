import { Link } from "react-router";
type MobileNavbarItemProps = {
  Icon: React.ElementType;
  label: string;
  href: string;
};

export function MobileNavbarItem({ Icon, label, href }: MobileNavbarItemProps) {
  return (
    <Link
      to={href}
      className="flex flex-col items-center justify-center gap-[2px]"
    >
      <Icon className="h-[20px] w-[20px]" />
      <span className="text-micro-2 text-palette-005">{label}</span>
    </Link>
  );
}
