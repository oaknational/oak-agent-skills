# `oak-skills status`

Reports whether the synced skills still match the package, without changing anything: which skills are clean, which files were edited, whether the skills are out of date, and anything in the skill folders that `oak-skills` didn't write.

## Usage

```sh
pnpm exec oak-skills status [--json]
```

## Options

| Option   | What it does                                       |
| -------- | -------------------------------------------------- |
| `--json` | Prints the result as JSON, for scripts and agents. |

## How it compares the skills

The synced skills are read-only in a consuming repository. The lockfile pins the package, but agents read the committed copies, so `status` compares each skill with the installed package's own copy, file by file, using the checksums in `.agents/skills/.oak-manifest.json`. It needs the package installed, but no network access.

## Exit codes

`status` uses the same exit codes as [`oak-skills check`](oak-skills-check.md#exit-codes), apart from 6. When several apply, the highest wins.

## Associated documentation

- [Exit codes](exit-codes.md): what each code means, and how to fix it
