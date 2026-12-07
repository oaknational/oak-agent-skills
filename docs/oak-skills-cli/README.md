# The `oak-skills` command-line tool

`oak-skills` is the command-line tool in the `@oaknational/oak-agent-skills` package. A consuming repository uses it to receive Oak's agent skills, keep them up to date, and send improvements back to the central repository.

## Usage

```sh
pnpm exec oak-skills <command> [options]
```

Every command finds the repository root with git and acts there, whichever folder you run it from. In a pnpm workspace, the packages in folders such as `apps/` and `packages/` are never touched: the skills, the settings and the manifest all live at the root.

## Commands

| Command                                         | What it does                                                                                                   |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [`oak-skills init`](oak-skills-init.md)         | Sets up a repository to receive Oak skills. Only creates what's missing.                                       |
| [`oak-skills sync`](oak-skills-sync.md)         | Writes the skills the repository receives into `.agents/skills/`, and links them for Claude Code.              |
| [`oak-skills status`](oak-skills-status.md)     | Reports whether the synced skills still match the package, without changing anything.                          |
| [`oak-skills check`](oak-skills-check.md)       | Fails if the synced skills have changed or are out of date, naming the fix. For CI.                            |
| [`oak-skills promote`](oak-skills-promote.md)   | Sends a local edit to a skill, or a new skill for the repository, to the central repository as a pull request. |
| [`oak-skills validate`](oak-skills-validate.md) | Checks every skill against the rules. Runs only in the central repository.                                     |

## Global options

| Option            | What it does                                  |
| ----------------- | --------------------------------------------- |
| `--help`, `-h`    | Shows help for `oak-skills`, or for a command |
| `--version`, `-v` | Shows the installed version                   |

## Exit codes

`status` and `check` share exit codes 0 to 6, and every other command exits 0 on success and 1 on failure. Every command also uses 64 for a mistake in the command line and 70 for a bug in the tool. [Exit codes](exit-codes.md) explains each one, and how to fix it.

## Associated documentation

- [Shared and repository specific skills](about-skills.md): what a repository receives, and where each kind of skill lives
- [Practical usage](../practical-usage/README.md): step-by-step guides for the common tasks
