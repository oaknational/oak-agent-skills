# `oak-skills promote`

Sends a local edit to a synced skill, or a new skill for the repository specific bundle, to the central repository as a pull request, attributed to the repository it came from.

## Usage

```sh
pnpm exec oak-skills promote <name> [--new [--repo <code>]] [--bump <patch|minor|major>] [--message <text>] [--dry-run]
```

`<name>` is the skill's name, which is also its folder name, such as `oak-tdd` or `owa-routing`.

## Options

| Option                         | What it does                                                                                                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--new`                        | Proposes a drafted skill for the repository specific bundle, rather than an edit to a synced one.                                                                               |
| `--repo <code>`                | With `--new`, proposes the first skill of a new repository specific bundle. Only applies while `oakSkills` has no `repo`, and to a code the installed version doesn't have yet. |
| `--bump <patch\|minor\|major>` | The version bump the change needs, instead of being asked. It defaults to `patch` for an edit and `minor` for `--new`.                                                          |
| `--message <text>`             | Why you made the change, used for the title, the changeset and the pull request. Required without a terminal, such as in a script.                                              |
| `--dry-run`                    | Prints the change and what `promote` would do, without cloning, opening or changing anything.                                                                                   |

## Requirements

- `git`, and the GitHub CLI `gh` signed in with `gh auth login`.
- Write access to the central repository, which every Oak engineer has.
- Skills that are otherwise clean and up to date: [`oak-skills status`](oak-skills-status.md) reporting only local edits. If the installed version has changed since the last sync, promote from the version the skills came from first.

`promote` checks all of these before it changes anything.

## What it does

For an edit to a synced skill:

1. Clones the central repository with your own `gh` login, and creates a branch from `main`.
2. Applies your change against the release your copy came from, with a three-way merge, so it still applies if the skill has changed since. Files git ignores stay out of it.
3. Sets the skill's `metadata.updated` to today, and adds a changeset with the bump.
4. Opens a pull request with a Conventional Commit title and the template filled in, including an `Originating-Repo:` line naming your repository. If the merge conflicted, the pull request is a draft with the conflict marked. If GitHub won't open it, `promote` deletes the branch it pushed and changes nothing locally.
5. Restores the synced copy with [`oak-skills sync`](oak-skills-sync.md), so your own pull request passes `check`.

With `--new`, it proposes the whole draft folder, from `.agents/skills/<name>/` or `.claude/skills/<name>/`, for `skills/repos/<code>/`, apart from files git ignores. The name must start with the repository's code and a hyphen. If there's a draft in both folders, they must be the same apart from files git ignores. Instead of restoring a synced copy, it removes the local draft, naming any ignored files that go with it.

With `--new --repo <code>`, the pull request also adds a line for `skills/repos/<code>/` to the central repository's `CODEOWNERS`, naming the skills maintainers, and adds the code to its spelling list.

## Exit codes

| Code | Meaning                                                                                                        |
| ---- | -------------------------------------------------------------------------------------------------------------- |
| 0    | The pull request was opened, or the dry run finished.                                                          |
| 1    | `promote` stopped before changing anything, such as when `gh` isn't signed in or the skill hasn't been edited. |
| 5    | A configuration problem in `oakSkills`.                                                                        |
| 64   | The command line itself was wrong, such as `--repo` without `--new`.                                           |
| 70   | A bug in `oak-skills`.                                                                                         |

## Associated documentation

- [Editing a synced skill and promoting it to the package](../practical-usage/contributing-skills/editing-a-synced-skill-and-promoting-it-to-the-package.md)
- [Proposing a skill for your repository specific bundle](../practical-usage/contributing-skills/proposing-a-skill-for-your-repository-specific-bundle.md)
- [oak-skills promote stopped](../troubleshooting/oak-skills-promote-stopped.md): what each message means
- [Versioning](../practical-usage/releasing-retiring-skills/versioning.md): choosing the bump
