import type { FallbackProps } from "react-error-boundary";



export function ErrorFallBack({ resetErrorBoundary }: Readonly<FallbackProps>)  {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5">
      <h1>Something Went Wrong Please Try Again</h1>
      <button
        className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-white"
        onClick={resetErrorBoundary}
      >
        Try Again
      </button>
    </div>
  );
}
