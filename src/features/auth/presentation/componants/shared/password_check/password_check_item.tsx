type PasswordCheckItemProps = {
  rule: string;
  isValid: boolean;
};
export function PasswordCheckItem({
  rule,
  isValid,
}: Readonly<PasswordCheckItemProps>) {
  return (
    <div className="flex items-center gap-[8px]">
      {isValid ? (
        <span className="material-symbols-outlined text-[12px] text-palette-020">
          check_circle
        </span>
      ) : (
        <span className="material-symbols-outlined text-[12px] text-palette-007">
          circle
        </span>
      )}

      <p className="text-caption-2 text-palette-001">{rule}</p>
    </div>
  );
}
