export function ProjectPageHeader() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex text-label-medium-2 uppercase">
        <p className="mr-2">Projects</p>
        <span className="px-[6px]">{">"}</span>
        <p>Add new project</p>
      </div>

      <p className="text-display-medium text-primary-default">Add New Project</p>
    </div>
  );
}
