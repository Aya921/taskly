import { NavLink } from "react-router";
type MobileNavbarItemProps = {
  Icon: React.ElementType;
  label: string;
  href: string;
  end?: boolean;
};

export function MobileNavbarItem({
  Icon,
  label,
  href,
  end,
}: Readonly<MobileNavbarItemProps>) {
  return (
    <NavLink
      to={href}
      end={end}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center gap-[2px] ${isActive ? "text-micro text-primary-default" : "text-micro-2 text-palette-005"}`
      }
    >
      <Icon className="h-[20px] w-[20px]" />
      <span>{label}</span>
    </NavLink>
  );
}
