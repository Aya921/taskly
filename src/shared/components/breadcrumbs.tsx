import { Link, useMatches } from "react-router";

export function Breadcrumbs() {
  const matches = useMatches();
  const crumbs = matches.filter(
    (m) => (m.handle as { crumb?: string } | undefined)?.crumb,
  );
  if (crumbs.length <= 1) return null;
  return (
    <nav className="flex items-center gap-2 text-label-medium-2 uppercase">
      {crumbs.map((m, i) => (
        <span key={m.id} className="flex items-center gap-2">
          {i > 0 && <span>{">"}</span>}
          {i === crumbs.length - 1 ? (
            <span className="text-primary-default">{(m.handle as { crumb: string }).crumb}</span>
          ) : (
            <Link className="text-palette-008 pr-2" to={m.pathname}>{(m.handle as { crumb: string }).crumb}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}