## Weekly Submission — Week 3

### 1. Submission Summary

- Added the forgot-password and reset-password flows through the auth architecture, with a resend countdown and a retry limit
- Added update project (edit page) through the project clean-architecture layers
- Added the project members list with loading, empty, and error states
- Made the members page responsive to match the mobile design, and refactored the shared form layout, headers, and breadcrumbs for reuse

### 2. Completed Tasks

| Task ID | Task title           | Status    |
| ------- | -------------------- | --------- |
| TASK-01 | Forgot Password      | Completed |
| TASK-02 | Reset Password       | Completed |
| TASK-03 | Update Project       | Completed |
| TASK-04 | Project Members List | Completed |

### 3. Task Demonstrations — Jam.dev

Add one [Jam.dev](https://chromewebstore.google.com/detail/jam/iohjgamcilhbgmhbnllfolmkmmekfmci) recording for every completed task. Each recording should show the feature working, the main user flow, and relevant edge cases.

| Task ID | Task title                                | Jam.dev recording                                      |
| ------- | ----------------------------------------- | ------------------------------------------------------ |
| TASK-01 | Forgot Password&Reset Password            | https://jam.dev/c/f787b9b3-9edc-4978-b299-a567c3648f87 |
| TASK-03 | Update Project                            | https://jam.dev/c/331efe45-96bf-48d9-ae85-9d5dbe99adc2 |
| TASK-04 | Project Members List (desktop and mobile) | https://jam.dev/c/383c9d95-0383-44c2-aac2-42ec91eb19b5 |

**Recording checklist**

- [✔️ ] Every completed task has its own Jam.dev recording.
- [✔️ ] The recording demonstrates the actual implementation, not just code.
- [ ✔️] Main user flows and relevant edge cases are demonstrated.
- [ ✔️] No credentials, API keys, personal data, or secrets are visible.

### 4. Implementation Details

- **Forgot password:** sends `POST /auth/v1/recover` with the user's email through the auth layers (use case, repo, data source, service). After success it shows a confirmation alert with a 5-minute resend countdown. A resend counter limits how many times the email can be resent.
- **Reset password:** the recovery token is read from the email link's URL hash, stored in `sessionStorage`, and the hash is removed from the URL. The new password is saved with `PUT /auth/v1/user` using that token. The form validates the password rules and that both passwords match. If no token exists, the user is redirected to the forgot-password page.
- **Update project:** `PATCH /rest/v1/projects?id=eq.<projectId>` with `{ name, description }`. The id comes from the current route (`:projectId/edit`) and the access token is added by the request wrapper. The edit page reuses the add-project form pre-filled with the project data, shows a success or error toast, refreshes the projects context, and returns to the projects list. The Save button shows a loading state while the request runs.
- **Project members:** loaded with `POST /rest/v1/rpc/get_project_members` and body `{ p_project_id }`, where the id comes from the route (`:projectId/member`), through the project layers (use case, repo, data source, service, DTO, mapper). The page shows a loading skeleton, an empty state, and an error state with retry.
- **Responsive members page:** a mobile card layout and a desktop table layout built only with Tailwind breakpoints. The mobile layout has a centered title, bordered member cards, and an invite button at the bottom. The loading skeleton follows the same responsive layout.
- **Refactors:** moved the form layout pieces into `shared/form_layout`, added a reusable `HeaderWithBtn` and `Avatar`, and updated `Breadcrumbs` to show the project name and render non-link crumbs as text.

### 5. Testing & Validation

- [✔️ ] All submitted tasks were tested manually.
- [ ✔️] Main user flows work as expected.
- [ ✔️] Relevant edge cases were tested.
- [ ✔️] Responsive behavior was checked where applicable.
- [✔️ ] API success, loading, empty, and error states were checked where applicable.
- [✔️ ] Browser console has no unexpected errors or React warnings.
- [ ✔️] Network tab has no unexpected failed requests.

### 6. Pre-submission Checklist

**Code quality**

- [✔️] Lint command passes.
- [✔️] TypeScript/type checks pass.
- [✔️ ] No unused imports or variables.
- [✔️ ] Code follows the project's conventions.
- [ ✔️] No unnecessary duplication or unrelated refactoring.

**Build & stability**

- [✔️] Production build completes successfully.
- [ ✔️] No known runtime errors.
- [ ✔️] No unexpected browser console errors or warnings.

**Code cleanliness & security**

- [ ✔️] No temporary hardcoded/mock data unless explicitly required by the task.
- [✔️] No unnecessary `console.log` or debugging statements.
- [ ✔️] No commented-out or dead code.
- [ ✔️] No temporary files or unused assets.
- [ ✔️] No exposed secrets, API keys, tokens, or credentials.

**Git & PR**

- [ ✔️] All weekly tasks are included in this PR.
- [ ✔️] No unrelated changes are included.
- [✔️ ] Commit messages are meaningful.
- [ ✔️] I reviewed the complete diff before requesting review.
- [ ✔️] No merge conflicts remain with the target branch.

### 7. Challenges, Questions & Mentor Feedback

- **Challenges / blockers:** Keeping one form and one page layout reusable for both add and edit project, and building the members page so the desktop table and the mobile cards share the same components.
- **Questions:** None
- **Areas where I want feedback:** The recovery-token handling in the reset-password flow, and the structure of the shared form layout components.

### 8. Self-review

- I reviewed the forgot-password and reset-password flows for validation, the resend countdown and retry limit, and the missing-token redirect.
- I reviewed update project for the pre-filled form, the route-based project id, and API success and failure toasts.
- I reviewed the members page for loading, empty, and error states, and compared the mobile layout with the design.
- The invite member button on the members page is not connected to an invite flow yet. Epics and tasks pages are still placeholders.

---

> By submitting this PR, I confirm that I reviewed the changes and that the checklist above accurately reflects the current state of my work.
