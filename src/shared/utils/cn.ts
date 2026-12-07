import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "text-heading-h1",
        "text-heading-h2",
        "text-heading-h3",
        "text-heading-h3-2",
        "text-display-medium",
        "text-body-large",
        "text-body-medium",
        "text-body-medium-2",
        "text-body-small",
        "text-label-large",
        "text-label-medium",
        "text-caption",
        "text-caption-2",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
