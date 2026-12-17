import { Link, useMatches, useParams } from "react-router";
import { useProjects } from "../../features/dashboard/presentation/hooks/use_projects";
import { RoutesName } from "../../routes/routes_name";

export function Breadcrumbs() {
  const matches = useMatches();
  const params=useParams()
  const {getProjectById}=useProjects()
  const projectId=params.projectId
  const crumbs = matches.flatMap(
    (m)=> {
      const crumb=(m.handle as { crumb?: string } | undefined)?.crumb
      return crumb?[{
        id:m.id,
        label:crumb,
        to:m.pathname,
       
      }]:[]
    }
      
  );
  
  if (crumbs.length <= 1) return null;
  if(projectId){
    const project=getProjectById(projectId)
    if(project){
      crumbs.splice(-1,0,{
        id:project.id,
        label:project.name,
        to:RoutesName.projects,
       
        
      })
    }

  }

 
  return (
    <nav className="flex items-center gap-2 text-label-medium-2 uppercase">
      {crumbs.map((m, i) => (
        <span key={m.id} className="flex items-center gap-2">
          {i > 0 && <span>{">"}</span>}
          {i === crumbs.length - 1 ? (
            <span className="text-primary-default">{m.label}</span>
          ) : (
            <Link className="text-palette-008 pr-2" to={m.to}>{m.label}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}