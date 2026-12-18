# oak-skills promote stopped

`oak-skills promote` checks everything it needs before it changes anything, and says what to fix. Find its message below.

| Message                                                   | What to do                                                                                                                                                                          |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| gh is not installed, or not signed in                     | Install the [GitHub CLI](https://cli.github.com/), then run `gh auth login`.                                                                                                        |
| You don't have write access                               | Ask the skills maintainers for access, or raise a `skill-feedback` issue describing the change.                                                                                     |
| The skills are out of date                                | The installed version changed after the last sync, so `promote` can't tell your edit apart from the update. Check out the previous lockfile, reinstall, promote, then update again. |
| Something oak-skills didn't write is in the skill folders | Promote that draft first with `--new`, or remove it.                                                                                                                                |
| The skill hasn't been edited                              | There's nothing to promote: the copy matches the synced one.                                                                                                                        |
| No release tag                                            | oak-agent-skills has no `v<version>` tag for your installed version. Tell the skills maintainers.                                                                                   |
| The change couldn't be applied                            | The skill was removed or moved on `main` since your version. Raise a `skill-feedback` issue describing the change instead.                                                          |
| The title would be too long                               | Give a shorter reason with `--message`.                                                                                                                                             |
| oakSkills names no repo                                   | For your repository's first skill, pass `--repo <code>` with the code the skills maintainers gave you.                                                                              |
| oakSkills names a repo the package has no bundle for      | Remove `oakSkills.repo` from `package.json`, then run `promote --new` with `--repo <code>`.                                                                                         |
| The installed package already has that bundle             | Set `oakSkills.repo` to that code, run `oak-skills sync`, then promote without `--repo`.                                                                                            |
| Different drafts in both skills folders                   | Keep the draft you want to propose, delete the other, and promote again.                                                                                                            |
| Couldn't open the pull request                            | `promote` deleted the branch it pushed, so run it again once GitHub is reachable. If it says it couldn't, delete the `promote/` branch in oak-agent-skills first.                   |

If the merge conflicted, `promote` still opens the pull request, as a draft with the conflict marked, and restores your copy. Resolve the conflict in the pull request.

## Associated documentation

- [Improving a skill in your repository and contributing it back to oak-agent-skills](../practical-usage/contributing-skills/editing-a-synced-skill-and-promoting-it-to-the-package.md)
- [Adding a skill that belongs to your repository](../practical-usage/contributing-skills/proposing-a-skill-for-your-repository-specific-bundle.md)
