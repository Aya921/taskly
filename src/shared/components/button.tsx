import clsx from "clsx";

type ButtonProps = {
  isValid: boolean;
  onClick: () => void;
  children: React.ReactNode;
  type: "submit" | "button" | "reset";
  loading?: boolean;
  error?: string;
};

export function Button({
  isValid,
  onClick,
  children,
  type,
  loading,
  error,
}: Readonly<ButtonProps>) {
    console.log(error,loading)
  return (
    <>
    <button
      type={type}
      disabled={!isValid||loading}
      onClick={onClick}
      className={clsx(
        `w-full cursor-pointer rounded-[8px] bg-linear-to-r from-[#003D9B] to-[#0052CC] h-[48px] text-label-large text-background-default disabled:cursor-not-allowed disabled:opacity-50 }`,
      )}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <span className="loading-dot"></span>
          <span className="loading-dot"></span>
          <span className="loading-dot"></span>
        </span>
      ) : (
        children
      )}
    
    </button>
    {error && <span className="text-status-error">{error}</span>}
    
    </>
  );
}
