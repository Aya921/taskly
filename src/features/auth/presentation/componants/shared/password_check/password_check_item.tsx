
type PasswordCheckItemProps={
    rule:string
}
export function PasswordCheckItem({rule}:Readonly<PasswordCheckItemProps>) {
  return (
    <div className="flex items-center gap-[8px]">
      <span className="material-symbols-outlined text-[12px] text-palette-020">
        check_circle
      </span>

      <p className="text-caption-2 text-palette-001">{rule}</p>
    </div>
  );
}
