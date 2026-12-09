function ProjectCardSkeleton() {
  return (
    <div className="flex flex-col gap-4 rounded-[8px] border border-palette-016 bg-background-default p-6 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
      <div className="h-32 w-full animate-pulse rounded bg-palette-017" />
      <div className="h-6 w-[70%] max-w-[190px] animate-pulse rounded-sm bg-palette-017" />
      <div className="h-4 w-[45%] max-w-[127px] animate-pulse rounded-sm bg-palette-017" />
    </div>
  );
}

export function ProjectsLoadingSkeleton() {
  return (
    <div className="flex flex-col gap-8 md:gap-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-heading-h1 text-primary-default md:text-display-medium">
            Projects
          </p>
          <p className="text-body-medium-2 text-palette-001 md:text-body-large">
            Manage and curate your projects
          </p>
        </div>
        <div className="h-10 w-full animate-pulse rounded-[2px] bg-palette-017 sm:w-[209px] sm:shrink-0" />
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-6 opacity-40">
        {Array.from({ length: 6 }, (_, index) => (
          <ProjectCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}
