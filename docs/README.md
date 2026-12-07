# `oak-agent-skills` documentation

## About skills

> What a repository receives, and where each kind of skill lives

- [Shared skills](oak-skills-cli/about-skills.md#shared-skills): skills written to work in any repository, chosen by group
- [Repository specific skills](oak-skills-cli/about-skills.md#repository-specific-skills): skills written for one repository, in its repository specific bundle
- [Skills index](../skills/README.md): every skill in the package, the group or repository specific bundle that includes it, and what it does

## The `oak-skills` command-line tool

> Every command, the options it takes, and its exit codes

- [Overview](oak-skills-cli/README.md): how to run `oak-skills`, and what each command does
- [`oak-skills init`](oak-skills-cli/oak-skills-init.md)
- [`oak-skills sync`](oak-skills-cli/oak-skills-sync.md)
- [`oak-skills status`](oak-skills-cli/oak-skills-status.md)
- [`oak-skills check`](oak-skills-cli/oak-skills-check.md)
- [`oak-skills promote`](oak-skills-cli/oak-skills-promote.md)
- [`oak-skills validate`](oak-skills-cli/oak-skills-validate.md)
- [Exit codes](oak-skills-cli/exit-codes.md): what each exit code means, and how to fix it

## Practical usage

> Step-by-step guides for the common tasks with the library, grouped by what you're trying to do

- Setting up
  - [Installing in a new repository](practical-usage/setting-up/installing-in-a-new-repository.md)
- Receiving skills
  - [Choosing which shared skills you receive](practical-usage/receiving-skills/choosing-which-shared-skills-you-receive.md)
  - [Receiving a skills update](practical-usage/receiving-skills/receiving-a-skills-update.md)
  - [Staying on an older version](practical-usage/receiving-skills/staying-on-an-older-version.md)
- Contributing skills
  - [Editing a synced skill and promoting it to the package](practical-usage/contributing-skills/editing-a-synced-skill-and-promoting-it-to-the-package.md)
  - [Proposing a skill for your repository specific bundle](practical-usage/contributing-skills/proposing-a-skill-for-your-repository-specific-bundle.md)
  - [Adding a shared skill](practical-usage/contributing-skills/adding-a-shared-skill.md)
  - [Adding a group of shared skills](practical-usage/contributing-skills/adding-a-group-of-shared-skills.md)
- Releasing and retiring skills
  - [Releasing skills](practical-usage/releasing-retiring-skills/releasing-skills.md)
  - [Versioning](practical-usage/releasing-retiring-skills/versioning.md)
  - [Deprecating a skill](practical-usage/releasing-retiring-skills/deprecating-a-skill.md)
  - [Removing a skill from the package](practical-usage/releasing-retiring-skills/removing-a-skill-from-the-package.md)

## Writing and contributing skills

> What a good skill looks like, and how to add or change one

- [Skill authoring standard](writing-contributing-skills/skill-authoring-standard.md): what a good skill looks like inside, its required fields, and how to write its description and instructions
- [Contributing a skill](writing-contributing-skills/contributing-a-skill.md): where a skill belongs, how to name it, groups, vendoring and deprecating skills, changesets, and review

## Troubleshooting

> The problems a consuming repository is most likely to meet, and how to fix them

- [Troubleshooting oak-skills](troubleshooting/README.md): every problem covered, in one list
- [No skills update pull request arrived](troubleshooting/no-skills-update-pull-request-arrived.md)
- [The sync workflow didn't run](troubleshooting/the-sync-workflow-didnt-run.md)
- [Required checks didn't run again after the sync](troubleshooting/required-checks-didnt-run-again-after-the-sync.md)
- [Dependabot stopped rebasing a pull request](troubleshooting/dependabot-stopped-rebasing-a-pull-request.md)
- [oak-skills promote stopped](troubleshooting/oak-skills-promote-stopped.md)
- [Skill links were checked out as text files](troubleshooting/skill-links-were-checked-out-as-text-files.md)

## Elsewhere in the repository

- [How to contribute](../CONTRIBUTING.md), including setting up the repository
- [Security policy](../SECURITY.md), for reporting a vulnerability
- [Code of conduct](../CODE_OF_CONDUCT.md)
