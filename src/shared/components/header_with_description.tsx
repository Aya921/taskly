
type HeaderWithDescriptionProps = {
  title: string;
  description: string;
};
export function HeaderWithDescription({ title, description }: Readonly<HeaderWithDescriptionProps>) {
    return (
        
            <div className="text-center">
              <h1 className="text-heading-h1 text-primary-default">{title}</h1>
      
              <p className="text-body-medium-2 mx-auto text-palette-012 pb-[40px] pt-[8px] ">
                {description}
              </p>
            </div>
       
    )
}