# Contributing

Thank you for your interest in Oak's agent skills. This repository is public so that anyone can read the skills and the `oak-skills` tool, but how you can contribute depends on whether you work at Oak National Academy.

## Are pull requests accepted?

Only from Oak engineers. Every pull request comes from a branch in this repository, so `oak-skills promote` never needs to fork it, and checks that need secrets can always run. We'd rather say so plainly than leave a pull request unanswered.

If you don't work at Oak, you can still help: open a `skill-feedback` issue to report a skill that gave a wrong or unhelpful answer, fired when it shouldn't have, or didn't fire when it should.

Please don't report security vulnerabilities in an issue. Follow [SECURITY.md](SECURITY.md) instead.

## Code of conduct

Everyone taking part in this project is expected to follow the [code of conduct](CODE_OF_CONDUCT.md).

## For Oak engineers

### Setting up

1. Run `nvm use` to set Node 24.22.1 or a later Node 24, as `.nvmrc` and `engines` say, then run `corepack enable` so that `pnpm` runs the version in `package.json`.
2. Install the non-npm tools the checks use via Homebrew or an equivalent package manager: gitleaks, lychee, actionlint and zizmor.
3. Run `pnpm install`. It also installs the git hooks, which check each commit.

`AGENTS.md` lists every command, and CI runs the same checks on every pull request.

### Making a change

To add or change a skill, follow the [skill rules](docs/writing-contributing-skills/skill-rules.md). They cover where guidance belongs, naming, frontmatter, groups and versioning.

To use the `oak-skills` tool in a consuming repository, see the [guide to using oak-skills](docs/oak-skills-cli/README.md).

- Work on a branch and open a pull request against `main`.
- Give the pull request a [Conventional Commit](https://www.conventionalcommits.org/) title, such as `feat(oak-security-review): check for secrets in logs`. Pull requests are squash-merged, so the title becomes the commit on `main`.
- Add a changeset with `pnpm changeset` if you change `skills/`, `templates/` or `src/`, because those folders ship in the package.
- Never add personal data, such as names, usernames or email addresses, or anything we wouldn't publish on our website. Published versions are public and permanent.
- Keep code comments rare, brief and in plain English, so someone new to the project can follow them. Explain why something is done, not what the code does.
