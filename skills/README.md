# Skills

This folder holds every skill the package publishes. Each repository that uses `oak-skills` receives some of them, chosen by the `oakSkills` settings in its `package.json`.

| Path                 | What it holds                                                                            |
| -------------------- | ---------------------------------------------------------------------------------------- |
| `shared/`            | Shared skills, written to work in any repository                                         |
| `shared/groups.json` | Groups: named lists of shared skills for repositories to choose from                     |
| `repos/<code>/`      | Bundles: skills written for one repository, such as `repos/owa/` for Oak-Web-Application |

## Shared skills and bundles

Where a skill goes depends on who it's written for.

A shared skill covers how Oak works, not how one codebase works: opening a pull request, writing tests first, reviewing a change for security. It works the same way in every repository. Shared skills live in `shared/`, and their names start with `oak-`.

A bundle skill only makes sense in one repository, because it relies on that repository's code, tools or conventions. Each repository has at most one bundle, in a folder named after its code, and the names of its skills start with that code, such as `owa-`. A repository always receives its whole bundle. There's nothing to choose, because every skill in it was written for that repository. [The bundles README](repos/README.md) explains how a bundle is laid out, received and created.

## Groups

Not every shared skill suits every repository. An accessibility review helps a repository that renders pages for people, but means nothing to one that only serves an API. Every skill a repository receives adds its description to the list agents load at the start of each session, so a skill that doesn't fit takes up space and can fire on the wrong request.

Groups let each repository take only the shared skills that fit it. A group is a named list of shared skills, defined in `shared/groups.json`, such as `base`, for every repository, and `frontend`, for repositories with an interface. A repository subscribes to one or more groups, and can add or drop single shared skills with `shared.include` and `shared.exclude`. Every shared skill belongs to at least one group, and can belong to several.

## Groups only hold shared skills

A group can't include a bundle skill. A bundle skill is written for one repository, so a group that carried it would send it to repositories it doesn't fit. Its own repository doesn't need a group to get it either, because it already receives its whole bundle. `pnpm validate` fails if a group lists a skill that isn't in `shared/`.

If a bundle skill turns out to be useful elsewhere, make it a shared skill: rewrite it so it no longer depends on its repository, move it to `shared/` with an `oak-` name, and add it to a group.

## What a repository receives

A repository chooses its skills in the `oakSkills` settings of its root `package.json`, which mirror this folder: `shared` chooses from `shared/`, and `repo` names a folder in `repos/`.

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

It receives the skills in its groups, plus `include`, minus `exclude`, plus its whole bundle.

- [Skills index](../docs/SKILLS_INDEX.md): every skill, with its group or bundle
- [Contributing a skill](../docs/contributing-a-skill.md): naming, placement, groups and review
- [Choosing your skills](../docs/cli.md#choosing-your-skills): the `oakSkills` settings in full
