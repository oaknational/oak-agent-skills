# `oak-skills init`

Sets up a repository to receive Oak skills. It only creates what's missing, and never overwrites a file.

## Usage

```sh
pnpm exec oak-skills init [--group <name>]... [--repo <code>] [--dry-run]
```

## Options

| Option           | What it does                                                                                               |
| ---------------- | ---------------------------------------------------------------------------------------------------------- |
| `--group <name>` | Also receives this group, on top of `base`, such as `--group frontend`. Repeat it for more than one group. |
| `--repo <code>`  | Receives the repository specific bundle with this code, such as `--repo owa`.                              |
| `--dry-run`      | Shows what `init` would do, and changes nothing.                                                           |

`--group` and `--repo` only apply when `package.json` has no `oakSkills` settings yet. Otherwise `init` leaves the settings alone, and warns if an option differs from them.

## What it does

1. Writes a starter `AGENTS.md`, about 100 lines of orientation for agents, for the team to fill in.
2. Writes `CLAUDE.md` holding `@AGENTS.md`, so Claude Code reads the same file.
3. Writes `.github/workflows/oak-skills-check.yml`, which runs `oak-skills check` on every pull request.
4. Writes `.github/workflows/oak-skills-sync.yml`, which syncs the skills on Dependabot's update pull requests.
5. Writes `.github/dependabot.yml`, checking npm daily, with the skills package in a Dependabot group of its own.
6. Adds `oakSkills` to the root `package.json`, with the `base` group, any groups named with `--group`, and the bundle named with `--repo`.
7. Runs the first [`oak-skills sync`](oak-skills-sync.md).

## Files you already have

When a file already exists, `init` leaves it alone and prints what to add to it, in a **To do** list:

| File or setting                                      | What `init` asks you to add                                                                                                                                                                                 |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLAUDE.md`                                          | A line holding just `@AGENTS.md`, at the top.                                                                                                                                                               |
| `.github/dependabot.yml`                             | A Dependabot group of its own for `@oaknational/oak-agent-skills` in the npm update for the repository root, listed before any group that would also take it. Dependabot uses the first group that matches. |
| A Dependabot group that takes every package          | The package in its `exclude-patterns`, for a group with the pattern `*`, one with no `patterns`, or a security-update group. Security updates never use a version-update group.                             |
| A Dependabot `cooldown` in the npm update            | The package in its `exclude` list, or every skills release waits out the cooldown.                                                                                                                          |
| `minimumReleaseAge` in `pnpm-workspace.yaml`         | The package in `minimumReleaseAgeExclude`, for the same reason.                                                                                                                                             |
| `.prettierignore`, when the repository uses Prettier | `.agents/skills/`, if the Prettier check covers Markdown or JSON. Otherwise Prettier rewrites the synced files, and `check` reports them as edited.                                                         |
| `.gitignore`, when it ignores either skills folder   | A rule that keeps the skill folders, such as `.claude/*` followed by `!.claude/skills/`. Otherwise what `sync` writes isn't committed.                                                                      |

## What it prints

`init` lists each file it created or kept, then the **To do** list above, then a **Checklist** of set-up it can't do for you:

- The organisation's Oak Agent Skills GitHub App is installed on the repository, so the sync workflow's commit starts the required checks again.
- The organisation Dependabot secrets `OAK_SKILLS_APP_CLIENT_ID` and `OAK_SKILLS_APP_KEY` are available to the repository.
- `package.json` has a `packageManager` field naming pnpm, which the workflows use to install the right version.
- `package.json` has an `engines.node` field, which the workflows read to set up Node.
- `oak-skills check` is a required status check. Making it one needs a repository admin, or a custom role that can edit repository rules.

## Exit codes

| Code | Meaning                                                                                      |
| ---- | -------------------------------------------------------------------------------------------- |
| 0    | Set up, or a dry run found nothing in the way.                                               |
| 4    | Something `oak-skills` didn't write blocks a skill or its link, so that skill wasn't synced. |
| 5    | A configuration problem, such as an unknown group or an invalid `--repo` code.               |
| 64   | The command line itself was wrong, such as an unknown option.                                |
| 70   | A bug in `oak-skills`.                                                                       |

## Associated documentation

- [Installing in a new repository](../practical-usage/setting-up/installing-in-a-new-repository.md): setting up a repository, step by step
