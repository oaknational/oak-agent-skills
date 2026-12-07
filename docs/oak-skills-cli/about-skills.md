# About skills

An agent skill is a folder of instructions that a coding agent, such as Claude Code, Codex, Cursor or GitHub Copilot, loads when a task needs it: reviewing a pull request, say, or checking an interface for accessibility. This repository is the one place Oak's skills are written and reviewed, and every Oak repository receives the same versions through the npm package `@oaknational/oak-agent-skills`.

## What a repository consuming this package receives

The `skills/` folder holds every skill the package publishes. Each repository that uses `oak-skills` receives some of them, chosen by the `oakSkills` property in its `package.json` file. The keys within this property mirror that folder: `shared:` chooses from `skills/shared/`, and `repo:` names a folder in `skills/repos/`. For example the `package.json` field for `Oak-Web-Application` would look like:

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

## The two skills folders

Where a skill goes depends on who it's written for.

| Path                        | What it holds                                                                                   |
| --------------------------- | ----------------------------------------------------------------------------------------------- |
| `skills/shared/`            | Shared skills, written to work in any repository                                                |
| `skills/shared/groups.json` | Groups: named lists of shared skills for repositories to choose from                            |
| `skills/repos/<code>/`      | Bundles: skills written for one repository, such as `skills/repos/owa/` for Oak-Web-Application |

### Shared skills

A shared skill is general and re-usable across more than one Oak repository. For example a skill for starting a ticket, opening a pull request, reviewing a change for security. It works the same way in every repository. Shared skills live in `skills/shared/`, and their names must always start with `oak-`.

Just because a skill is in the `shared/` folder doesn't mean ... . In certain cases

These shared skills can also be grouped.

### Repository specific skills

A repository specific skill belong in the `skills/repos/<repo-shorthand>` folder. For example Oak-Web-Application specific skills would belong in the `skills/repos/owa/` folder. These skills only makes sense in the context of a specific repository, because they on that repository's code, tools or conventions.

Each repository has at most one bundle, in a folder named after its code, and the names of its skills start with that code, such as `owa-`. A repository always receives every skill specified in its bundle. [The bundles README](../../skills/repos/README.md) explains how a bundle is laid out, received and created.

### Personal skills

Skills you want only for yourself belong in `~/.claude/skills/` or `~/.agents/skills/` on your own machine, not in a repository. Don't give them the `oak-` prefix: in Claude Code, a personal skill overrides a project skill with the same name.

## Associated documentation

- [Skills index](../../skills/README.md): every skill, with its group or repository specific bundle
- [Contributing a skill](../writing-contributing-skills/contributing-a-skill.md): naming, placement, groups and review
- [Choosing your skills](oak-skills-sync.md#settings): the `oakSkills` settings in full
