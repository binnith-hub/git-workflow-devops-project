# Git Workflow DevOps Project

A Node.js (Express) app used to demonstrate professional Git practices: branches, pull requests, merge conflict resolution, stash, tags and releases.

## Project structure

```
src/      Express app (/, /health, /version)
test/     Jest tests
docs/     Documentation and screenshots
Dockerfile
```

## Branching strategy

| Branch | Purpose |
|---|---|
| `main` | Stable, release-ready code |
| `dev` | Integration branch |
| `feature/*` | One branch per change |

Flow: `feature/*` -> PR -> `dev` -> PR -> `main` -> tag `v1.0.0`

## Steps performed

### 1. Repository setup
Created the repo, copied the app, added `.gitignore` (ignores `node_modules`), first commit pushed to `main`.

```bash
git add .
git commit -m "Add Node.js app, tests and Dockerfile"
git push origin main
git checkout -b dev
git push -u origin dev
```

### 2. Feature branch and pull request (feature -> dev)
Created `feature/add-version-endpoint` from `dev`, added a `/version` endpoint, ran tests, pushed and opened a PR.

```bash
git checkout -b feature/add-version-endpoint
git add . && git commit -m "Add /version endpoint"
git push -u origin feature/add-version-endpoint
```

Later, `feature/add-docs` was merged into `dev` through PR #2 with base `dev`.

![PR feature to dev](docs/screenshots/01-pr-feature-to-dev.png)

### 3. Release pull request (dev -> main)
PR #3 merged `dev` into `main` for the first release.

![PR dev to main](docs/screenshots/02-pr-dev-to-main.png)

### 4. Tag and release
```bash
git checkout main
git pull origin main
git tag -a v1.0.0 -m "Release v1.0.0: first stable release"
git push origin v1.0.0
```

A GitHub Release `v1.0.0` was also published from this tag (see the Releases section of the repo).

### 5. Merge conflict and resolution
Two branches (`feature/conflict-a` and `feature/conflict-b`) changed the same line of `docs/conflict-demo.md` (`staging` vs `production`). After merging A into `dev`, the PR for B showed a conflict.

![Merge conflict compare page](docs/screenshots/04-merge-conflict.png)
![Merge conflict on PR](docs/screenshots/04-merge-conflict-pr.png)

Resolved locally:

```bash
git fetch origin
git merge origin/dev        # CONFLICT (add/add)
# edit file, remove <<<<<<<, =======, >>>>>>> markers, keep the correct value
git add docs/conflict-demo.md
git commit -m "Resolve merge conflict in conflict-demo.md"
git push
```

### 6. Git stash
Stash saves uncommitted changes temporarily so the working tree is clean.

```bash
git stash          # save changes
git stash list     # view stashes
git stash pop      # restore changes
```

![Git stash](docs/screenshots/06-git-stash.png)

## Run locally

```bash
npm ci
npm test
npm start
```

## Endpoints

- `GET /health` returns `{ "status": "ok" }`
- `GET /version` returns `{ "version": "1.0.0" }`

## Author

P. Binnith Reddy (binnith-hub)