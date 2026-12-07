# Required checks didn't run again after the sync

The sync workflow pushes its commit with a token from Oak's GitHub App, so GitHub runs the pull request's checks again on that commit. A commit pushed with a workflow's own `GITHUB_TOKEN` wouldn't start them, and the pull request would wait for checks that never report.

## What to check

Every check is in your repository.

1. **The skipped run is expected.** The sync workflow's own run for the App's push shows as skipped, because there's nothing left to sync.
2. **The sync commit's author is the App's bot account.** If it's `github-actions[bot]` instead, the workflow file has been changed to push with `GITHUB_TOKEN`. Compare it with the template in the installed package, `node_modules/@oaknational/oak-agent-skills/templates/workflows/oak-skills-sync.yml`.
3. **To start the checks by hand,** close the pull request and reopen it.

## Associated documentation

- [The sync workflow didn't run](the-sync-workflow-didnt-run.md)
