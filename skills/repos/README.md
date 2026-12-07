# Repository specific skill bundles

This folder holds repository bundles. Until a repository proposes the first one, this README is the only file here.

A bundle is a set of skills written for one repository, because they rely on its code, tools or conventions. Skills that work in any repository are shared skills, in `skills/shared/`.

## How a bundle is laid out

Each bundle is a folder named after its repository's code, with a folder for each skill inside it:

```text
skills/repos/
  owa/
    owa-routing/
      SKILL.md
```

- A code is two to four lowercase letters, such as `owa` for Oak-Web-Application. The skills maintainers give each repository its code, and `oak` is reserved.
- Each skill's name starts with the code and a hyphen, such as `owa-routing`.
- Nothing else declares a bundle. `oak-skills` reads each folder here as a bundle and takes its name from the folder.

## Receiving a bundle

A repository receives its bundle by setting `repo` to its code in the `oakSkills` settings of its root `package.json`, then running `pnpm exec oak-skills sync`:

```json
{
  "oakSkills": {
    "shared": { "groups": ["base"] },
    "repo": "owa"
  }
}
```

A repository has one code, so it receives at most one bundle, and every skill in it. [Choosing your skills](../../docs/oak-skills-cli/oak-skills-sync.md#settings) explains every setting.

## Creating a repository bundle

A bundle starts with its first skill, proposed from the repository that needs it. Draft the skill in `.agents/skills/<code>-<name>/` in that repository, then run:

```sh
pnpm exec oak-skills promote owa-routing --new --repo owa
```

`promote` opens a pull request here that adds the skill to `skills/repos/<code>/`, a `CODEOWNERS` line for the folder, and the code to the spelling list. Once a release includes the skill, set `oakSkills.repo` and run `sync`. [The first skill of a new bundle](../../docs/practical-usage/contributing-skills/proposing-a-skill-for-your-repository-specific-bundle.md#your-repositorys-first-skill) has the details, and [the guide to contributing a skill](../../docs/writing-contributing-skills/contributing-a-skill.md) covers how to write one.
