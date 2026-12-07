# The sync workflow didn't run

The `oak-skills-sync.yml` workflow adds the updated skills to a skills update pull request. It only runs on a pull request that Dependabot opened in your repository and that bumps `@oaknational/oak-agent-skills`.

## What to check

If a skills update pull request has no sync commit, check these in your repository:

1. **The workflow exists on the default branch.** `oak-skills init` writes it to `.github/workflows/oak-skills-sync.yml`.
2. **The pull request changes `package.json` or `pnpm-lock.yaml`.** Those changes are what start the workflow.
3. **The GitHub App can push.** The Oak Agent Skills GitHub App must be installed on the repository, and the `OAK_SKILLS_APP_CLIENT_ID` and `OAK_SKILLS_APP_KEY` secrets must be visible to Dependabot.

## Syncing by hand instead

1. Check out the pull request's branch.
2. Install, then sync the skills:

   ```sh
   pnpm install
   pnpm exec oak-skills sync
   ```

3. Commit the result with `[dependabot skip]` in the message, so Dependabot can still rebase the pull request.

## Associated documentation

- [Receiving a skills update](../practical-usage/receiving-skills/receiving-a-skills-update.md): what normally happens after a release
- [Required checks didn't run again after the sync](required-checks-didnt-run-again-after-the-sync.md)
