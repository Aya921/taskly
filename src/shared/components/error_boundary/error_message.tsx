type ErrorMessageProps = {
  error: Error | null;
  onClick: () => void;
};

export function ErrorMessage({ error, onClick }: Readonly<ErrorMessageProps>) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5">
      <h1>Something Went Wrong Please Try Again</h1>
      <p>{error?.message || "An unknown error occurred."}</p>
      <button
        className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-white"
        onClick={onClick}
      >
        Try Again
      </button>
    </div>
  );
}
