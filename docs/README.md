# `oak-agent-skills` documentation

## The `oak-skills` command-line tool

> Every command, the options it takes, and its exit codes

- [Overview](oak-skills-cli/README.md): how to run `oak-skills`, and what each command does
  - Understanding the difference between [shared and repository specific skills](oak-skills-cli/about-skills.md)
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
  - [Setting up oak-agent-skills](practical-usage/contributing-skills/setting-up-oak-agent-skills.md)
  - [Improving a skill in oak-agent-skills](practical-usage/contributing-skills/editing-a-skill-in-the-central-repository.md)
  - [Improving a skill in your repository and contributing it back to oak-agent-skills](practical-usage/contributing-skills/editing-a-synced-skill-and-promoting-it-to-the-package.md)
  - [Adding a skill that belongs to your repository](practical-usage/contributing-skills/proposing-a-skill-for-your-repository-specific-bundle.md)
  - [Adding a skill shared across Oak repositories](practical-usage/contributing-skills/adding-a-shared-skill.md)
  - [Adding a skill group](practical-usage/contributing-skills/adding-a-group-of-shared-skills.md)
- Releasing and retiring skills
  - [Releasing skills](practical-usage/releasing-retiring-skills/releasing-skills.md)
  - [Versioning](practical-usage/releasing-retiring-skills/versioning.md)
  - [Deprecating a skill](practical-usage/releasing-retiring-skills/deprecating-a-skill.md)
  - [Removing a skill from the package](practical-usage/releasing-retiring-skills/removing-a-skill-from-the-package.md)

## Writing and contributing skills

> What a good skill looks like, and how to add or change one

- [Skill authoring standard](writing-contributing-skills/skill-authoring-standard.md): what a good skill looks like inside, its required fields, and how to write its description and instructions
- [Skill rules](writing-contributing-skills/skill-rules.md): where a skill belongs, how to name it, groups, vendoring and deprecating skills, changesets, and review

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

- [How to contribute](../CONTRIBUTING.md)
- [Security policy](../SECURITY.md), for reporting a vulnerability
- [Code of conduct](../CODE_OF_CONDUCT.md)
