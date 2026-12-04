## Weekly Submission — Week [1]

### 1. Submission Summary

- completed the User Signup and Login tasks
- make the  remember me functionality
- make the dashboard layout and complete the responsive of it for both mobile and desktop

### 2. Completed Tasks

| Task ID | Task title | Status |
|---|---|---|
| TASK-01 | User Registration  | Completed |
| TASK-02 | User Login | Completed |
| TASK-02 | Layout | Completed|

### 3. Task Demonstrations — Jam.dev

Add one Jam.dev recording for every completed task. Each recording should show the feature working, the main user flow, and relevant edge cases.
https://chromewebstore.google.com/detail/jam/iohjgamcilhbgmhbnllfolmkmmekfmci

| Task ID | Task title | Jam.dev recording |
|---|---|---|
| TASK-01 | User Registration | https://jam.dev/c/a962609c-9397-4ba6-8aff-8eda10e855ec |
| TASK-02 | User Login  | https://jam.dev/c/6d576aec-20ea-4a06-8e73-bbc6f0da4c5b |
| TASK-03 | Layout  | https://jam.dev/c/bf2473a0-9db4-401c-b5b4-a204d5721212 |

**Recording checklist**
- [✔️] Every completed task has its own Jam.dev recording.
- [✔️] The recording demonstrates the actual implementation, not just code.
- [✔️] Main user flows and relevant edge cases are demonstrated.
- [✔️] No credentials, API keys, personal data, or secrets are visible.


### 4. Implementation Details

- Implemented Signup and Login and Layout
- Added Remember Me functionality through the authentication session handling in fetchWrapper.
- Created a reusable, responsive Dashboard Layout for mobile and desktop.
- Followed Clean Architecture and reusable component patterns to keep the code maintainable.

### 5. Testing & Validation

Explain how you tested the implementation. Mention any scenarios that need special attention.

- [✔️ ] All submitted tasks were tested manually.
- [ ✔️] Main user flows work as expected.
- [ ✔️] Relevant edge cases were tested.
- [✔️ ] Responsive behavior was checked where applicable.
- [ ✔️] API success, loading, empty, and error states were checked where applicable.
- [ ✔️] Browser console has no unexpected errors or React warnings.
- [ ✔️] Network tab has no unexpected failed requests.

### 6. Pre-submission Checklist

**Code quality**
- [✔️ ] Lint command passes.
- [ ✔️] TypeScript/type checks pass.
- [✔️ ] No unused imports or variables.
- [✔️ ] Code follows the project's conventions.
- [ ✔️] No unnecessary duplication or unrelated refactoring.

**Build & stability**
- [ ✔️] Production build completes successfully.
- [✔️ ] No known runtime errors.
- [✔️ ] No unexpected browser console errors or warnings.

**Code cleanliness & security**
- [✔️ ] No temporary hardcoded/mock data unless explicitly required by the task.
- [✔️ ] No unnecessary `console.log` or debugging statements.
- [✔️ ] No commented-out or dead code.
- [✔️ ] No temporary files or unused assets.
- [ ✔️] No exposed secrets, API keys, tokens, or credentials.

**Git & PR**
- [ ✔️ ] All weekly tasks are included in this PR.
- [✔️ ] No unrelated changes are included.
- [✔️ ] Commit messages are meaningful.
- [ ✔️] I reviewed the complete diff before requesting review.
- [✔️ ] No merge conflicts remain with the target branch.

### 8. Challenges, Questions & Mentor Feedback

- **Challenges / blockers:** The remember me functionality and the responsive of the layout
- **Questions:** None
- **Areas where I want feedback:** The remember me functionality at the fetchWrapper file and the layout folder

### 9. Self-review

- I reviewed the Signup and Login flows to ensure that authentication works correctly, including form validation, error handling, and the Remember Me functionality.

- I also reviewed the dashboard layout, focusing on component structure, code reusability, and responsive behavior across mobile and desktop screen sizes.

- I checked the fetchWrapper implementation, layout components, and overall code organization to ensure consistency with the project's architecture

- Further improve in responsive for the sidebar in layout .
---

> By submitting this PR, I confirm that I reviewed the changes and that the checklist above accurately reflects the current state of my work.