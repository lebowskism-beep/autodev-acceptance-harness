# AutoDev Acceptance Harness

Public, synthetic-only repository for proving the isolated Node test executor.

## Safety boundary

- Do not add secrets, credentials, personal data, or source from any real project.
- The workflow has no secrets and grants only `contents: read`.
- The runner checks out this repository, then executes Node's built-in test runner inside a network-disabled, unprivileged Docker container.
- The container receives the workspace read-only, has no Docker socket, and has CPU, memory, process, and time limits.
- Results are uploaded as a short-retention Actions artifact.

## Dispatch

1. Open **Actions**.
2. Select **Synthetic Node Acceptance Executor**.
3. Select **Run workflow** on the `main` branch.
4. Enter a task ID containing 1-64 letters, digits, dots, underscores, or hyphens.
5. Select **Run workflow**.

The current sample suite is intentionally dependency-free and uses `node:test`.
