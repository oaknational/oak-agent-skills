# Versioning

The package has one version number for everything in it: every skill, the `oak-skills` tool and its templates. Each change records how big a change it is in a changeset, and the next release's version is worked out from those.

Every consuming repository receives each new version through a Dependabot pull request, which its team reviews. The version tells them how closely to look.

## Choosing the version bump

| Bump  | When                                                                                                                                                                                                  |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Major | A change that can break a repository receiving the skills: a shared skill removed or renamed, a shared skill's description changed so it fires on different requests, or a skill taken out of a group |
| Minor | A new skill, shared or in a repository specific bundle, a new group, a skill added to a group, or a change to when a skill in a repository specific bundle fires                                      |
| Patch | Wording changes that don't change when a skill fires, and fixes                                                                                                                                       |

A change to a repository specific bundle is never major, because it only affects that one repository.

## Before version 1.0.0

Until the package reaches 1.0.0, record a breaking change as `minor` in the changeset. Changesets would otherwise turn a major bump of a 0.x version into 1.0.0.

The change is still breaking, so say so where people will see it: mark the pull request title with `!`. Pull requests are squash-merged, so the title becomes the commit on `main`.

## Examples

| Change                                                                   | Changeset | Pull request title                                                    |
| ------------------------------------------------------------------------ | --------- | --------------------------------------------------------------------- |
| Fixing a typo in `oak-tdd`                                               | `patch`   | `fix(oak-tdd): correct a typo`                                        |
| Adding `oak-dependency-review` to the `base` group                       | `minor`   | `feat(oak-dependency-review): add a skill for reviewing dependencies` |
| Adding a `backend` group with its first skill                            | `minor`   | `feat: add a backend group`                                           |
| Adding `owa-routing` to Oak-Web-Application's repository specific bundle | `minor`   | `feat(owa-routing): add a skill for routing conventions`              |
| Moving `oak-accessibility-review` out of `base`                          | `minor`   | `feat!: move oak-accessibility-review out of base`                    |
| Removing `oak-pr-create`                                                 | `minor`   | `feat!: remove oak-pr-create`                                         |

Moving a skill out of a group, such as out of `base`, takes it away from every repository that relied on that group. That's why it's breaking, even though the skill itself still exists.

## Recording the bump

- **In the central repository**, run `pnpm changeset`, choose the bump and write a one-line summary. Any change to `skills/`, `templates/` or `src/` needs one, and CI fails without it.
- **With `oak-skills promote`**, the changeset is added for you. `promote` asks which bump the change needs, or takes it from `--bump`. It suggests `patch` for an edit and `minor` for a new skill.

## Associated documentation

- [Releasing](releasing-skills.md): how changesets become a release
- [Contributing a skill](../../writing-contributing-skills/contributing-a-skill.md): adding or changing a skill
- [Staying on an older version](../receiving-skills/staying-on-an-older-version.md): skipping a release in a consuming repository
