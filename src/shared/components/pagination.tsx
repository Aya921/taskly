import { Button } from "./button";

const pageButtonClassName =
  "flex h-10 w-10 items-center justify-center rounded-[6px] border border-palette-037 bg-background-default text-label-medium text-palette-001";

const activePageButtonClassName =
  "flex h-10 w-10 items-center justify-center rounded-[6px] border border-palette-023 bg-palette-023 text-label-medium text-background-default";

type PaginationItem = {
  id: string;
  label: string;
  isActive?: boolean;
  ariaLabel?: string;
};

const paginationItems: PaginationItem[] = [
  { id: "prev", label: "<", ariaLabel: "Previous page" },
  { id: "1", label: "1", isActive: true },
  { id: "2", label: "2" },
  { id: "3", label: "3" },
  { id: "ellipsis", label: "..." },
  { id: "15", label: "15" },
  { id: "next", label: ">", ariaLabel: "Next page" },
];

export function Pagination() {
  return (
    <nav
      aria-label="Pagination"
      className="flex w-full items-center justify-end gap-2"
    >
      {paginationItems.map((item) => (
        <Button
          key={item.id}
          type="button"
          isValid={true}
          aria-label={item.ariaLabel}
          aria-current={item.isActive ? "page" : undefined}
          className={
            item.isActive ? activePageButtonClassName : pageButtonClassName
          }
        >
          {item.label}
        </Button>
      ))}
    </nav>
  );
}
