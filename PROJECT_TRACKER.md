# CFA_FTTH Project Tracker

Last updated: 2026-12-07

## Project Summary

CFA_FTTH is a Django REST Framework backend and React/Vite frontend application for managing OLT infrastructure records and FTTH-related workflows.

## Status Legend

| Status | Meaning |
|---|---|
| Done | Implemented and initially verified |
| In Progress | Under active development |
| Blocked | Waiting on an external dependency or decision |
| Planned | Known work, not started |
| Needs Validation | Implemented but not verified by tests or end-to-end checks |

## Work Tracker

| ID | Area | Task | Status | Owner | Notes |
|---|---|---|---|---|---|
| TRK-001 | Backend | Django project setup | Done |  | Backend, settings, ASGI, WSGI, and URL configuration exist |
| TRK-002 | Backend | Authentication API | Needs Validation |  | JWT token, refresh, and registration routes are configured |
| TRK-003 | Backend | OLT model and migration | Needs Validation |  | OLT and OLT infrastructure charge models are present |
| TRK-004 | Backend | OLT REST API | Needs Validation |  | ViewSets and serializers are implemented |
| TRK-005 | Backend | Database setup | Needs Validation |  | SQLite database and migration files are present |
| TRK-006 | Backend | Automated backend tests | Planned |  | OLT test module is still a placeholder |
| TRK-007 | Frontend | React/Vite setup | Done |  | Vite application and base scripts are configured |
| TRK-008 | Frontend | Application routing | Needs Validation |  | Login, protected pages, OLT, leads, and retention routes exist |
| TRK-009 | Frontend | Authentication UI | Needs Validation |  | Login, registration, logout, and protected-route components exist |
| TRK-010 | Frontend | OLT list UI | In Progress |  | OLT list component is currently modified |
| TRK-011 | Frontend | Add OLT form | In Progress |  | Formik form, Redux action, validation, and save flow are implemented |
| TRK-012 | Frontend | Infrastructure charge UI | Needs Validation |  | OLT-wise view and infrastructure charge form are present |
| TRK-013 | Frontend | Redux OLT state | Needs Validation |  | OLT slice is implemented and requires integration validation |
| TRK-014 | Frontend | Automated frontend tests | Planned |  | No test script or test suite is currently configured |
| TRK-015 | DevOps | Reproducible setup instructions | Planned |  | README does not yet document setup, run, migration, or test commands |
| TRK-016 | Quality | Remove generated cache/database noise | Planned |  | Repeated Python cache files and database changes should be checked before commit |

## Milestones

| Milestone | Target | Status | Exit Criteria |
|---|---|---|---|
| M1 - Local setup | TBD | In Progress | Backend migrations run; frontend installs and starts locally |
| M2 - Authentication | TBD | Needs Validation | Register, login, refresh, protected route, and logout work end to end |
| M3 - OLT workflow | TBD | In Progress | Create, list, update, and remove OLT records work end to end |
| M4 - Infrastructure charges | TBD | Needs Validation | Create and list infrastructure charge records work end to end |
| M5 - Release readiness | TBD | Planned | Builds and tests pass; setup is documented; generated files are cleaned |

## Current Focus

1. Verify the OLT create and list flow across Redux, React, and Django.
2. Add backend tests for authentication and OLT API behavior.
3. Add frontend build/lint validation.
4. Document local setup and run commands.
5. Review changes to the SQLite database and Python cache files before committing.

## Validation Checklist

- [ ] Install backend dependencies.
- [ ] Apply Django migrations.
- [ ] Start the Django development server.
- [ ] Test JWT registration, login, and refresh endpoints.
- [ ] Test OLT create, list, update, and delete endpoints.
- [ ] Install frontend dependencies.
- [ ] Run the frontend development server.
- [ ] Verify protected routes and logout behavior.
- [ ] Create and list an OLT through the UI.
- [ ] Create and list an infrastructure charge through the UI.
- [ ] Run Django tests.
- [ ] Run the frontend build.
- [ ] Run the frontend linter.
- [ ] Review `git diff` for unintended database or cache-file changes.

## Run Commands

Run these commands from the repository root.

### Backend

```powershell
Set-Location .\backend
..\env\Scripts\python.exe manage.py migrate
..\env\Scripts\python.exe manage.py runserver
..\env\Scripts\python.exe manage.py test
```

### Frontend

```powershell
Set-Location .\frontend
npm install
npm run dev
npm run build
npm run lint
```

## Risks and Issues

| ID | Type | Description | Next Action |
|---|---|---|---|
| ISS-001 | Testing | Backend test modules contain little or no test coverage | Add OLT and authentication test cases |
| ISS-002 | Repository Hygiene | Database and Python cache files are currently marked modified | Determine whether these files should remain in version control |
| ISS-003 | Documentation | The README only contains the project name | Add setup, environment, migration, run, and test instructions |
| ISS-004 | Validation | Several implemented features have not been verified end to end | Complete the validation checklist |

## Update Routine

1. Update task status after implementation and verification.
2. Add new tasks with the next available `TRK-*` ID.
3. Move completed milestone items from `Needs Validation` to `Done`.
4. Update `Last updated`.
5. Record test/build results in the relevant task notes.
6. Add new blockers to Risks and Issues and remove them when resolved.
