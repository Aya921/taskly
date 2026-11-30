type HeaderWithDescriptionProps = {
  title: string;
  description: string;
};
export function HeaderWithDescription({
  title,
  description,
}: Readonly<HeaderWithDescriptionProps>) {
  return (
    <div className="text-center">
      <h1 className="text-heading-h1 text-primary-default">{title}</h1>

      <p className="mx-auto pt-[8px] pb-[40px] text-body-medium-2 text-palette-012">
        {description}
      </p>
    </div>
  );
}
