import { cn } from "../utils/cn";

type HeaderWithDescriptionProps = {
  title: string;
  description: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};
export function HeaderWithDescription({
  title,
  description,
  className,
  titleClassName,
  descriptionClassName,
}: Readonly<HeaderWithDescriptionProps>) {
  return (
    <div className={cn("text-center", className)}>
      <h1
        className={cn("text-heading-h1 text-primary-default", titleClassName)}
      >
        {title}
      </h1>

      <p
        className={cn(
          "mx-auto pt-[8px] pb-[40px] text-body-medium-2 text-palette-012",
          descriptionClassName,
        )}
      >
        {description}
      </p>
    </div>
  );
}
