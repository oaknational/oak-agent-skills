# Exit codes

What each exit code from `oak-skills status` and `oak-skills check` means, and how to fix it. `check` links to the section for its exit code when it fails.

When several problems apply at once, the highest exit code wins, so fix that one first and run the command again.

## Summary

| Code | Meaning                                                                                                                                                                             | What to do                                                                             |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 0    | Clean                                                                                                                                                                               | Nothing                                                                                |
| 1    | A synced skill was edited locally                                                                                                                                                   | Run `oak-skills promote`, or revert the edit                                           |
| 2    | Out of date: the skills were synced from a different version from the one installed, `oakSkills` has changed since the last sync, or `.agents/skills/.oak-manifest.json` is missing | Run `oak-skills sync`                                                                  |
| 3    | Both: edited locally, and out of date                                                                                                                                               | Promote or revert, then sync                                                           |
| 4    | Something in `.agents/skills/` or `.claude/skills/` that `oak-skills` didn't write                                                                                                  | Move a skill into the central repository with `oak-skills promote --new`, or remove it |
| 5    | A configuration problem, such as an unknown group, skill or bundle in `oakSkills`                                                                                                   | Fix `package.json`                                                                     |
| 6    | `check` only: the `AGENTS.md` files on one path together pass 32 KiB                                                                                                                | Shorten them, and move how-to guidance into skills                                     |

Every command also uses these:

| Code | Meaning                                                                                        |
| ---- | ---------------------------------------------------------------------------------------------- |
| 64   | The command line itself was wrong, such as an unknown option                                   |
| 70   | A bug in `oak-skills`. Please report it in a `skill-feedback` issue in the central repository. |

## Exit code 1: a synced skill was edited

A synced skill no longer matches the installed package: a file in `.agents/skills/` changed, a file or link was added to or deleted from a synced skill, or a link in `.claude/skills/` was deleted or changed. `check` compares each skill with the package's own copy, so changing a file and its checksum in `.agents/skills/.oak-manifest.json` together is still an edit, and so is any change to the manifest's checksums, sources or links. Synced skills are read-only in consuming repositories, because the next sync would overwrite any change.

An edit often means the published skill is wrong or incomplete, so don't just throw it away:

- **If the edit improves the skill**, send it to the central repository with `pnpm exec oak-skills promote <skill>`. It opens a pull request there and restores the synced copy here, so your pull request passes. The improvement arrives with the next release.
- **If the edit was accidental**, or only the manifest changed, revert it with git, or run `pnpm exec oak-skills sync` to restore the synced copy.

## Exit code 2: the skills are out of date

The committed skills don't match what `oak-skills sync` would write now. This happens when:

- the installed version of `@oaknational/oak-agent-skills` differs from the version the skills were synced from, in either direction, such as after a dependency update or pinning an older version;
- the `oakSkills` settings in `package.json` changed, adding or removing skills;
- the repository has never been synced, or `.agents/skills/.oak-manifest.json`, the record of what was synced, is missing. Until it's synced, folders and links named after the skills it should have count as synced copies, and `sync` reports any that don't match.

Run `pnpm exec oak-skills sync` and commit the result. On a Dependabot pull request, the sync workflow does this for you; if it didn't, see [the sync workflow didn't run](../troubleshooting/the-sync-workflow-didnt-run.md).

## Exit code 3: edited and out of date

Both of the above. Deal with the edit first, by promoting or reverting it, as described for [exit code 1](#exit-code-1-a-synced-skill-was-edited). Then sync.

Promote before you sync: `oak-skills promote` compares your edit with the version it was synced from, and stops if the versions differ, because the comparison would be wrong. If you've already updated the package, check out the previous lockfile, promote, then update again.

## Exit code 4: something oak-skills didn't write

There's a folder or file in `.agents/skills/` or `.claude/skills/` that `oak-skills sync` didn't write, such as a skill drafted in this repository, or a skill left over from before the repository used `oak-skills`. Every skill lives in the central repository, so that it gets the same checks and reaches every repository that needs it.

- **To keep a skill**, propose it for your repository's bundle with `pnpm exec oak-skills promote --new <name>`. It removes the local draft, and the skill arrives with the next release.
- **Otherwise**, delete it.

`oak-skills` skips anything git ignores, because it's never committed: `check` doesn't report it, and `promote` leaves it out of the pull request. So for a local file such as `.DS_Store`, add it to `.gitignore` rather than deleting it each time. If git already tracks it, also run `git rm --cached <path>`, because a committed file still counts. When `sync` or `promote` replaces or removes a skill's folder, ignored files inside it go too, and each one is named.

Personal skills you don't want to share belong in `~/.claude/skills/` or `~/.agents/skills/` on your own machine, not in the repository. Don't give them the `oak-` prefix: in Claude Code, a personal skill overrides a project skill with the same name.

## Exit code 5: a configuration problem

`oak-skills` can't work out which skills the repository should have. The message says which of these it is:

- **An unknown group, bundle or skill name** in `oakSkills` in the root `package.json`, often a typo. The message lists the names that exist in the installed version.
- **No `oakSkills` settings.** Run `pnpm exec oak-skills init` to add them.
- **A setting `oak-skills` doesn't recognise**, or a value of the wrong type.
- **No root `package.json`**, or the command isn't running inside a git repository.
- **An unreadable `.agents/skills/.oak-manifest.json`.** Restore it from git, or delete it and run `pnpm exec oak-skills sync`, which writes a new one and keeps every skill folder that matches the installed package. If the message says the manifest comes from a newer `oak-skills`, install that version instead.
- **`.agents/skills` or `.claude/skills` is a link**, such as one folder linking to the other. `oak-skills` keeps the skills in `.agents/skills/` and makes one link per skill in `.claude/skills/`, so both must be real folders. Remove the link, then run `pnpm exec oak-skills sync`.

Fix the settings, then run the command again.

## Exit code 6: AGENTS.md is too large

Only `oak-skills check` reports this. The `AGENTS.md` files on one path, from the repository root down to a folder, together pass 32 KiB. Codex counts all of them against one budget and silently cuts off anything beyond it, so instructions at the end would be lost.

Keep each `AGENTS.md` to about 100 lines of orientation: what the repository is, its commands, its architecture and its rules. Move guidance on how to do a kind of task into a skill. `check` also warns, without failing, when a single `AGENTS.md` passes 100 lines.

## Other exit codes

| Code | Meaning                                                                                                                                           |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 64   | The command line was wrong, such as an unknown command or option. The message says what was wrong; run the command with `--help` for its options. |
| 70   | A bug in `oak-skills`. Please report it in a `skill-feedback` issue in the central repository, with the command you ran and its output.           |

## Associated documentation

- [The oak-skills command-line tool](README.md): every command, and the exit codes each one uses
- [Troubleshooting oak-skills](../troubleshooting/README.md): other problems with syncing, Dependabot updates, promoting and skill links
