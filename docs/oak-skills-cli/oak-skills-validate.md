# `oak-skills validate`

Checks every skill against the rules in [Contributing a skill](../writing-contributing-skills/contributing-a-skill.md). It only runs in the central repository, where `pnpm validate` runs it.

## Usage

```sh
pnpm exec oak-skills validate [path...]
```

`[path...]` limits the report to the skills that hold those paths, such as `skills/shared/oak-tdd/SKILL.md`, plus any problems that belong to the whole repository. The pre-commit hook passes the staged files this way.

`validate` takes no options.

## What it checks

- Each skill's folder, name, frontmatter, size, file references and contents.
- That every shared skill belongs to a group in `skills/shared/groups.json`, and every group lists only shared skills.
- That each repository specific bundle has a valid code and a line in `.github/CODEOWNERS`.
- The description budget: each repository specific bundle's descriptions, plus every shared skill's, stay within 8,000 characters.
- That `metadata.updated` changes whenever a skill does.
- That the skills index in `skills/README.md` is up to date.

## Exit codes

| Code | Meaning                                                                                                  |
| ---- | -------------------------------------------------------------------------------------------------------- |
| 0    | Every skill passed.                                                                                      |
| 1    | At least one problem, or `validate` was run outside the central repository. Each problem names its file. |
| 64   | The command line itself was wrong, such as an unknown option.                                            |
| 70   | A bug in `oak-skills`.                                                                                   |

Outside the central repository, it suggests [`oak-skills check`](oak-skills-check.md) instead.

## Associated documentation

- [Contributing a skill](../writing-contributing-skills/contributing-a-skill.md): the rules `validate` checks
- [Skill authoring standard](../writing-contributing-skills/skill-authoring-standard.md): what a good skill looks like inside
