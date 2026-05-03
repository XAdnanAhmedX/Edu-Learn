# Team Git Workflow (Edu-Learn)

## Branch strategy

- `main`: production-ready stable code only.
- `development`: shared integration branch for active development.
- feature branches: each teammate creates their own branch from `development`.

## Branch naming examples

- `munir/frontend-student-pages`
- `adnan/backend-auth`
- `sarah/sql-schema`

## Required workflow

1. Clone the repository.
2. Checkout development: `git checkout development`
3. Pull latest: `git pull origin development`
4. Create your own branch: `git checkout -b <your-name>/<segment>`
5. Confirm branch before working: `git status`
6. Commit and push only to your branch.
7. Open a pull request from your branch into `development`.

## Important rules

- Never push directly to `main` or `development`.
- Pull from `development` before starting new work.
- Keep commits small and clear.
