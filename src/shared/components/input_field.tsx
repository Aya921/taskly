type InputFieldProps = {
  label: string;
  placeholder: string;
  hint?:string  
}

export function InputField({ label, placeholder,hint }: Readonly<InputFieldProps>) {
    return (
        <div className="flex flex-col gap-[6px] min-w-0">
            <label htmlFor="name" className="text-caption">
                {label}
            </label>
            <input
                type="text"
                id="name"
                placeholder={placeholder}
                className="rounded-lg py-[14px] px-[16px] text-body-large bg-palette-002 text-pallette-007"
            />
               {hint&& <p className="text-caption-2 text-palette-041">
                   {hint}
                </p>}
           </div>
    )
}