import { ErrorMessage } from "../../../../shared/components/error_boundary/error_message";
import { Members } from "../components/members/members";
import { MembersLoadingSkeleton } from "../components/members/members_loading_skeleton";
import { NoProjectsEmptyState } from "../components/projects/no_projects_empty_state";
import { useProjectMembers } from "../hooks/use_project_members";

export function MembersPage() {
  const { members, isLoading, errorMessage, refetch, hasMembers } =
    useProjectMembers();

  if (isLoading) {
    return <MembersLoadingSkeleton />;
  }

  if (errorMessage) {
    return (
      <ErrorMessage
        onClick={refetch}
        title="Something went wrong"
        description="We're having trouble retrieving the project members right now. Please try again in a moment."
        actionLabel="Retry Connection"
      />
    );
  }

  return hasMembers ? (
    <Members members={members} />
  ) : (
    <NoProjectsEmptyState
      onClick={refetch}
      title="No Members"
      description="You don't have any members yet. Start by adding members to your project."
      actionLabel="Add Members"
    />
  );
}
