# `oak-skills check`

Fails if the synced skills have changed or are out of date, naming the fix. It uses the same comparison as [`oak-skills status`](oak-skills-status.md), and is meant for CI.

## Usage

```sh
pnpm exec oak-skills check
```

`check` takes no options.

## What it checks

- **The synced skills**, as `status` does. On a failure it names the fix and links to the section of [Exit codes](exit-codes.md) for its exit code.
- **The size of the repository's `AGENTS.md` files.** It warns when one passes about 100 lines, and fails when the files on any path from the root to a folder together pass 32 KiB, because Codex counts them against one budget.

It needs the package installed, but no network access: it compares the manifest with its own version.

`oak-skills init` adds `.github/workflows/oak-skills-check.yml`, which runs `check` on every pull request.

## Exit codes

When several apply, the highest wins.

| Code | Meaning                                                                                                                                                                              |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0    | Clean.                                                                                                                                                                               |
| 1    | A synced skill was edited locally.                                                                                                                                                   |
| 2    | Out of date: the skills were synced from a different version from the one installed, `oakSkills` has changed since the last sync, or `.agents/skills/.oak-manifest.json` is missing. |
| 3    | Both: edited locally, and out of date.                                                                                                                                               |
| 4    | Something in `.agents/skills/` or `.claude/skills/` that `oak-skills` didn't write.                                                                                                  |
| 5    | A configuration problem, such as an unknown group, skill or bundle in `oakSkills`.                                                                                                   |
| 6    | The `AGENTS.md` files on one path together pass 32 KiB.                                                                                                                              |
| 64   | The command line itself was wrong, such as an unknown option.                                                                                                                        |
| 70   | A bug in `oak-skills`.                                                                                                                                                               |

## Associated documentation

- [Exit codes](exit-codes.md): what each code means, and how to fix it
- [Installing in a new repository](../practical-usage/setting-up/installing-in-a-new-repository.md#running-the-check-in-your-existing-ci): running `check` in your existing CI instead
