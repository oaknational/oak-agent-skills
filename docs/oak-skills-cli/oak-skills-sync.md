# `oak-skills sync`

Writes the skills the repository receives into `.agents/skills/`, and links each one into `.claude/skills/` so Claude Code can see it too. Commit both folders, so every clone has the skills.

## Usage

```sh
pnpm exec oak-skills sync [--dry-run] [--json]
```

## Options

| Option      | What it does                                                                                                                                                                                                                                                |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--dry-run` | Prints what `sync` would add, update, remove and link, and changes nothing.                                                                                                                                                                                 |
| `--json`    | Prints the result as JSON, for scripts: the skills added, updated, removed and unchanged, the links created and removed, replaced edits, deleted files git ignores, unmanaged entries, conflicts and warnings. Combine it with `--dry-run` to see the plan. |

## Settings

`sync` reads the `oakSkills` settings in the root `package.json`:

```json
{
  "oakSkills": {
    "shared": {
      "groups": ["base", "frontend"],
      "include": [],
      "exclude": []
    },
    "repo": "owa"
  }
}
```

| Setting          | What it does                                                                                                                                                |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `shared.groups`  | The groups of shared skills to receive, such as `base` and `frontend`.                                                                                      |
| `shared.include` | Extra shared skills to receive, beyond the groups.                                                                                                          |
| `shared.exclude` | Shared skills to leave out, even though a group includes them.                                                                                              |
| `repo`           | The repository's code, such as `owa`. The repository receives every skill in that repository specific bundle. Leave it out if the repository has no bundle. |

The repository receives the skills in its groups, plus `include`, minus `exclude`, plus its whole repository specific bundle. An unknown group, bundle or skill name stops `sync` with exit code 5 and changes nothing. Excluding a skill that no group includes gives a warning, because it has no effect.

## What it changes

`sync` only changes what it manages:

- the skill folders it wrote in `.agents/skills/`;
- the links it made in `.claude/skills/`;
- `.agents/skills/.oak-manifest.json`, which records the package version, the settings, a checksum for every synced file, and the links.

It adds skills the repository now receives, updates those that changed in the installed version, and removes those it no longer receives. Running it twice changes nothing the second time.

| What it finds                                                         | What it does                                                                                                               |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Something it didn't write in `.agents/skills/` or `.claude/skills/`   | Leaves it alone, with a note.                                                                                              |
| A folder it didn't write, named after a skill the repository receives | Skips that skill, reports it, and exits with code 4.                                                                       |
| A local edit to a synced skill                                        | Replaces it, with a warning naming each file. Committed edits are still in git history.                                    |
| Files git ignores inside a skill, such as `.DS_Store`                 | Leaves them alone while the skill is unchanged. When it replaces or removes the skill, they go too, and it names each one. |

## Exit codes

| Code | Meaning                                                                                                                                                      |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0    | The sync succeeded, or a dry run found nothing in the way.                                                                                                   |
| 4    | Something `oak-skills` didn't write blocks a skill or its link.                                                                                              |
| 5    | A configuration problem: unknown names in `oakSkills`, no `oakSkills` settings, no root `package.json`, or not inside a git repository. Nothing was changed. |
| 64   | The command line itself was wrong, such as an unknown option.                                                                                                |
| 70   | A bug in `oak-skills`.                                                                                                                                       |

## Associated documentation

- [Choosing which shared skills you receive](../practical-usage/receiving-skills/choosing-which-shared-skills-you-receive.md): changing the settings, step by step
- [Receiving a skills update](../practical-usage/receiving-skills/receiving-a-skills-update.md): how the sync workflow runs `sync` on each update
