# Product Backlog

ID: TASK-001
Title: Scaffold Vite + React project with Tailwind CSS
Owner: DEV
Priority: High
Acceptance Criteria:
- Project created with React 18 + Vite
- Tailwind CSS configured
- Directory structure matches SRS
- Runs successfully locally

ID: TASK-002
Title: Implement Todo CRUD logic & UI
Owner: DEV
Priority: High
Acceptance Criteria:
- Input accepts text (TC-001)
- Add button creates task
- Empty input does not add task (TC-002)
- Mark task done toggles strikethrough (TC-004)
- Delete icon removes task (TC-003)
- UI updates instantly

ID: TASK-003
Title: Implement Data Persistence
Owner: DEV
Priority: High
Acceptance Criteria:
- Use `localStorage` to save tasks
- Data survives page refresh (TC-005)
- App resets safely on corrupted storage (TC-007)

ID: TASK-004
Title: Setup Automated Testing
Owner: QA (or DEV to write tests, QA to verify)
Priority: High
Acceptance Criteria:
- Vitest + React Testing Library configured
- Unit and Component tests written
- Coverage meets minimum requirements (Unit >= 80%, Component >= 70%)

ID: TASK-005
Title: Configure CI/CD Pipeline
Owner: QA/DEV
Priority: High
Acceptance Criteria:
- GitHub Action `.github/workflows/deploy.yml` created
- Pipeline installs, tests, builds, and deploys to `gh-pages` branch
- Production URL functional
