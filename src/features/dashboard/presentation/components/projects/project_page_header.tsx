import { Breadcrumbs } from "../../../../../shared/components/breadcrumbs";

interface FormPageHeaderProps {
  title: string;
  subtitle?: string;
}

export function FormPageHeader({
  title,
  subtitle,
}: Readonly<FormPageHeaderProps>) {
  return (
    <div className="flex flex-col gap-1 md:gap-4">
      <Breadcrumbs />
      <p className="text-heading-h1 text-primary-default md:text-display-medium">
        {title}
      </p>
      {subtitle && (
        <p className="text-body-medium-2 text-palette-001 md:text-body-large md:text-pallette-012">
          {subtitle}
        </p>
      )}
    </div>
  );
}
