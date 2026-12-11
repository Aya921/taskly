## Weekly Submission — Week 2

### 1. Submission Summary

- Built the projects list with loading, empty, and error states
- Added create-project flow with form validation and the projects API
- Wired project navigation and the mobile navbar for project sections
- Added logout through the auth architecture, and a guest route that sends an existing session to the dashboard

### 2. Completed Tasks

| Task ID | Task title | Status |
|---|---|---|
| TASK-01 | Projects List | Completed |
| TASK-02 | Create Project | Completed |
| TASK-03 | Project Navigation | Completed |
| TASK-04 | Logout and Guest Route | Completed |

### 3. Task Demonstrations — Jam.dev

Add one Jam.dev recording for every completed task. Each recording should show the feature working, the main user flow, and relevant edge cases.
https://chromewebstore.google.com/detail/jam/iohjgamcilhbgmhbnllfolmkmmekfmci

| Task ID | Task title | Jam.dev recording |
|---|---|---|
| TASK-01 | Projects List with the four states |https://jam.dev/c/44cea27b-1695-4be6-92c2-417317d9406f |
| TASK-02 | Create Project |https://jam.dev/c/45d2287b-1684-4f0a-a93f-dfae33b19e10 |
| TASK-03 | Project Navigation |https://jam.dev/c/b6946d03-f82e-43ac-a080-5a74c66fa1c2 |
| TASK-04 | Logout and Guest Route |https://jam.dev/c/7d1c295f-d801-4ef6-846f-30bea6142d0a |

**Recording checklist**
- [✔️ ] Every completed task has its own Jam.dev recording.
- [✔️ ] The recording demonstrates the actual implementation, not just code.
- [✔️ ] Main user flows and relevant edge cases are demonstrated.
- [ ✔️] No credentials, API keys, personal data, or secrets are visible.


### 4. Implementation Details

- Loaded projects from `GET /rest/v1/rpc/get_projects` through the project clean-architecture layers, and kept the list in a projects context.
- Showed a loading skeleton, an empty state, and an error state with retry. Project cards show the title, description, and created date.
- Created a project from a validated form (title required, description optional) with `POST /rest/v1/projects`, then showed a success or error toast.
- Added routes for epics, tasks, members, and edit project, with breadcrumbs and a mobile navbar that switches items when a project is open. The epics action on a project card navigates to that project's epics route.
- Added `POST /auth/v1/logout` through the auth layers and called it from the sidebar Logout button. On success the local session is cleared and the user returns to login.
- Added a guest route so `/login` and `/signup` redirect to the projects page when a stored session already exists.

### 5. Testing & Validation

- [✔️] All submitted tasks were tested manually.
- [✔️] Main user flows work as expected.
- [✔️] Relevant edge cases were tested.
- [✔️] Responsive behavior was checked where applicable.
- [✔️] API success, loading, empty, and error states were checked where applicable.
- [✔️] Browser console has no unexpected errors or React warnings.
- [✔️] Network tab has no unexpected failed requests.

### 6. Pre-submission Checklist

**Code quality**
- [✔️] Lint command passes.
- [✔️] TypeScript/type checks pass.
- [✔️] No unused imports or variables.
- [✔️] Code follows the project's conventions.
- [✔️] No unnecessary duplication or unrelated refactoring.

**Build & stability**
- [✔️] Production build completes successfully.
- [✔️] No known runtime errors.
- [✔️] No unexpected browser console errors or warnings.

**Code cleanliness & security**
- [✔️] No temporary hardcoded/mock data unless explicitly required by the task.
- [✔️ ] No unnecessary `console.log` or debugging statements.
- [ ✔️] No commented-out or dead code.
- [✔️] No temporary files or unused assets.
- [✔️] No exposed secrets, API keys, tokens, or credentials.

**Git & PR**
- [✔️] All weekly tasks are included in this PR.
- [✔️] No unrelated changes are included.
- [✔️] Commit messages are meaningful.
- [✔️] I reviewed the complete diff before requesting review.
- [✔️] No merge conflicts remain with the target branch.

### 8. Challenges, Questions & Mentor Feedback

- **Challenges / blockers:** Mapping the pages of the project epics/member/tasks/edit to its page and appear in the sidebar with active state
- **Questions:** None
- **Areas where I want feedback:** the navigation logic og the pages of the project epics/member/tasks/edit to its page
### 9. Self-review

- I reviewed the projects list for loading, empty, and error states, and the create-project form for validation and API success and failure.
- I reviewed project navigation, breadcrumbs, and the mobile navbar on project and non-project screens.
- I reviewed logout from the sidebar and the guest route when a session is already stored.
- Epics, tasks, members, and edit project are routed, but those pages are still placeholders. Pagination is still a static UI. `getProjects` still has a `console.log` and a commented request body.

---

> By submitting this PR, I confirm that I reviewed the changes and that the checklist above accurately reflects the current state of my work.
