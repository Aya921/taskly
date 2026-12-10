import { NavLink } from "react-router";

type FlySubitemsProps = {
 
  icon: React.ReactNode;
  title: string;
  href: string;
};

export const FlySubitems = ({
 
  icon,
  title,
  href,

}: FlySubitemsProps) => {

  return (
    <NavLink
      to={href}
      title={title}
      className={({ isActive }) =>
        `flex h-[40px] items-center gap-[12px] rounded-full px-[16px] ${isActive ? "bg-palette-003" : ""}`
        
      }
    >
      {icon}
      <p
        className={`truncate text-body-medium text-primary-default `}
      >
        {title}
      </p>
    </NavLink>
  );
};
