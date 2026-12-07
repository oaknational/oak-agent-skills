# No skills update pull request arrived

Dependabot opens the skills update pull request on its first scheduled run after a release. With the daily schedule `oak-skills init` writes, that's usually within a day. On a weekly schedule it can take up to a week.

## What to check

Every check is in your repository.

1. **The package isn't being held back.** The npm update in `.github/dependabot.yml` must exempt `@oaknational/oak-agent-skills` from any `cooldown`, and `pnpm-workspace.yaml` must exempt it from `minimumReleaseAge`. [Files you already have](../oak-skills-cli/oak-skills-init.md#files-you-already-have) shows what to add.
2. **Dependabot isn't paused.** GitHub pauses Dependabot when one of its pull requests has been open for more than 90 days and, in that time, nobody has merged or closed one, used an `@dependabot` command or changed `dependabot.yml`. A banner says so on the open Dependabot pull requests and in the repository's Dependabot settings. Merging or closing a Dependabot pull request starts it again.
3. **Dependabot's last run didn't fail.** Look at the latest `Dependabot Updates` run in the repository's Actions tab for an error.

## Associated documentation

- [Receiving a skills update](../practical-usage/receiving-skills/receiving-a-skills-update.md): what normally happens after a release
