import { Link, useMatches, useParams } from "react-router";
import { useProjects } from "../../features/dashboard/presentation/hooks/use_projects";

type Crumb = { id: string; label: string; to?: string };

export function Breadcrumbs() {
  const matches = useMatches();
  const params = useParams();
  const { getProjectById } = useProjects();
  const projectId = params.projectId;
  const crumbs: Crumb[] = matches.flatMap((m) => {
    const crumb = (m.handle as { crumb?: string } | undefined)?.crumb;
    return crumb
      ? [
          {
            id: m.id,
            label: crumb,
            to: m.pathname,
          },
        ]
      : [];
  });

  if (crumbs.length <= 1) return null;
  if (projectId) {
    const project = getProjectById(projectId);
    if (project) {
      crumbs.splice(-1, 0, {
        id: project.id,
        label: project.name,
      });
    }
  }

  const hasLink = (crumb: Crumb) => {
    if (crumb.to) {
      return (
        <Link className="pr-2 text-palette-008" to={crumb.to}>
          {crumb.label}
        </Link>
      );
    } else {
      return <span className="pr-2 text-palette-008">{crumb.label}</span>;
    }
  };

  return (
    <nav className="flex items-center gap-2 text-label-medium-2 uppercase">
      {crumbs.map((m, i) => (
        <span key={m.id} className="flex items-center gap-2">
          {i > 0 && <span>{">"}</span>}
          {i === crumbs.length - 1 ? (
            <span className="text-primary-default">{m.label}</span>
          ) : (
            hasLink(m)
          )}
        </span>
      ))}
    </nav>
  );
}
