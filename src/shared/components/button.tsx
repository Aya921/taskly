import { cn } from "../utils/cn";

type ButtonProps = {
  isValid: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  type: "submit" | "button" | "reset";
  loading?: boolean;
  error?: string;
  className?: string;
};

export function Button({
  isValid,
  onClick,
  children,
  type,
  loading,
  error,
  className,
}: Readonly<ButtonProps>) {
  return (
    // bg-linear-to-r from-[#003D9B] to-[#0052CC]
    //text-label-large
    <>
      <button
        type={type}
        disabled={!isValid || loading}
        onClick={onClick}
        className={cn(
          "h-[48px] cursor-pointer rounded-[8px] flex items-center justify-center  text-background-default disabled:cursor-not-allowed disabled:opacity-50",
          className,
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
