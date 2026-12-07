# oak-agent-skills

[![Checks on main: whether CI is passing](https://img.shields.io/github/actions/workflow/status/oaknational/oak-agent-skills/ci.yml?branch=main&label=checks&color=0550ae)](https://github.com/oaknational/oak-agent-skills/actions/workflows/ci.yml)
![Status: experimental, internal to Oak](https://img.shields.io/badge/status-experimental-9a6700)
[![Code style: formatted with Prettier](https://img.shields.io/badge/code_style-Prettier-6639ba)](https://prettier.io/)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-0550ae)](LICENSE)

Oak National Academy's shared agent skills, and the `oak-skills` tool that syncs them into a repository.

> [!IMPORTANT]
> The package is being piloted in a few Oak repositories, so expect changes before 1.0.0. It's an experimental internal Oak tool, and we don't support its use outside Oak.

## Quick start

In a repository you want to receive the skills, which needs Node 24.22.1 or a later Node 24 and pnpm 10 or 11:

1. Exempt the package from pnpm's release age, in `pnpm-workspace.yaml` at the root. Add it to the list if there is one, or create the file:

   ```yaml
   minimumReleaseAgeExclude:
     - '@oaknational/oak-agent-skills'
   ```

   Do this first. Otherwise pnpm holds back a new release and installs an older version for the first week after each release. pnpm 11 does this even when no release age is set. If the repository already exempts `'@oaknational/*'`, skip this step.

2. At the root, add the package and set it up:

   ```sh
   pnpm add -D @oaknational/oak-agent-skills
   pnpm exec oak-skills init
   ```

   In a pnpm workspace that lists packages, add `--workspace-root` to `pnpm add`, so the package goes in the root `package.json`.

`init` writes the settings, workflows and starter files the repository needs, runs the first sync and lists what it can't do for you. Add `--group frontend` for a repository with an interface. Review and commit what it wrote. The workflows install the Node version in `package.json`'s `engines.node`, so set it if it's missing. [Bootstrapping a repository](docs/practical-usage/setting-up/installing-in-a-new-repository.md) covers bundles, pnpm workspaces and the GitHub set-up.

## Documentation

The [documentation index](docs/README.md) lists every page. The main parts are:

- About skills
  - [Shared and repository specific skills](docs/oak-skills-cli/about-skills.md): what a repository receives, and where each kind of skill lives.
  - [Skill authoring standard](docs/writing-contributing-skills/skill-authoring-standard.md) and [skill rules](docs/writing-contributing-skills/skill-rules.md): what a good skill looks like, and the rules every skill must follow.
  - [Skills index](skills/README.md): every skill in the package, the group or repository specific bundle that includes it, and what it does.
- [The `oak-skills` command-line tool](docs/oak-skills-cli/README.md): every command, the options it takes, and its exit codes.
- [Practical usage](docs/practical-usage/README.md): step-by-step guides for setting up a repository, receiving skills, contributing a skill, and releasing and retiring skills.
- [Troubleshooting oak-skills](docs/troubleshooting/README.md): the problems a consuming repository is most likely to meet, and how to fix them.

## Contributing

Oak engineers can propose a skill or a change to one; [how to contribute](CONTRIBUTING.md) explains how, and what we accept from outside Oak. Please report security problems as the [security policy](SECURITY.md) describes.

## Licence

[MIT](LICENSE)
