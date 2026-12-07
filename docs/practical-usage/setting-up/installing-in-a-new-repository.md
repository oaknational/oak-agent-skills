# Installing in a new repository

To start receiving Oak's skills, a consuming repository must install the `@oaknational/oak-agent-skills` package and run `oak-skills init`. `init` writes everything the repository needs and runs the first sync.

The steps below set up a repository to use this package, using the example of Oak-Web-Application, which has an interface and its own repository specific bundle with the code `owa`. Every step runs in the repository you're setting up.

```mermaid
---
config:
  flowchart:
    wrappingWidth: 280
    subGraphTitleMargin:
      top: 6
      bottom: 22
  themeCSS: "code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.85em; white-space: nowrap; display: inline-block; background: #ffffff; color: #0b2433; border: 1px solid #1b4965; border-radius: 999px; padding: 1px 8px; margin: 2px 0; } .cluster-label .nodeLabel, .cluster-label span { font-weight: 700; text-decoration: underline; }"
---
flowchart TD
  accTitle: Installing in a new repository
  accDescr: In your repository, you exempt the package from pnpm's release age, install it, preview oak-skills init with a dry run and then run it. Init writes the settings, workflows and skills. You work through its to-do list and checklist, including setting up the GitHub App and required check, then review and commit what it wrote. The repository is then ready to receive skills updates.

  subgraph yours [Your repository]
    direction TB
    A["Exempt the package from pnpm's release age in <code>pnpm-workspace.yaml</code>"]
    B["Install the package<br/><code>pnpm add -D @oaknational/oak-agent-skills</code>"]
    C["Preview what init will do<br/><code>pnpm exec oak-skills init --dry-run</code>"]
    D["Run it<br/><code>pnpm exec oak-skills init</code>"]
    E(["Settings, workflows and skills written"])
    F["Work through the to-do list and checklist"]
    G["Review and commit"]
    H(["Ready for skills updates"])
  end
  GH{{GitHub}}

  A -->|then| B
  B -->|then| C
  C -->|looks right| D
  D -->|writes| E
  E -->|prints what's left| F
  F -->|set up the App and required check| GH
  F -->|done| G
  G -->|merged| H

  classDef you fill:#cae9ff,stroke:#1b4965,color:#0b2433;
  classDef auto fill:#1b4965,stroke:#0b2433,color:#ffffff;
  classDef decision fill:#ffd166,stroke:#7a5901,color:#1a1a1a;
  classDef external fill:#e0e0e0,stroke:#4a4a4a,color:#1a1a1a;
  class A,B,C,D,F,G you
  class E,H auto
  class GH external
  style yours fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
```

_Rectangles are things you do, rounded boxes happen for you, and the hexagon is a service outside the repositories._

## Steps

1. Exempt the package from pnpm's release age, in the root `pnpm-workspace.yaml`. Create the file if there isn't one:

   ```yaml
   minimumReleaseAgeExclude:
     - '@oaknational/oak-agent-skills'
   ```

   > [!IMPORTANT]
   >
   > Do this before installing. Without the exemption, `pnpm add` installs an older version for the first week after each release, and `pnpm exec` refuses to run while the lockfile holds a version that's too new. If the repository already exempts `'@oaknational/*'`, there's nothing to add.

2. Install the package at the repository root as a dev dependency. In a pnpm workspace, add `--workspace-root`:

   ```sh
   pnpm add -D @oaknational/oak-agent-skills
   ```

3. Preview what `init` will do by using `--dry-run`, then run it:

   ```sh
   pnpm exec oak-skills init --group frontend --repo owa --dry-run
   pnpm exec oak-skills init --group frontend --repo owa
   ```

   Every repository receives the `base` group. Leave out `--group frontend` if your repository has no user interface, and `--repo owa` if it has no repository specific bundle yet.

   `init` adds these settings to the root `package.json`:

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

4. Work through the two lists `init` prints at the end:
   - **To do:** changes to files you already have, such as `.github/dependabot.yml`. `init` never edits an existing file, so it tells you what to add.
   - **Checklist:** set-up on GitHub, such as installing the Oak Agent Skills GitHub App and making `oak-skills check` a required check.

5. Review and commit everything `init` wrote, including `.agents/skills/` and `.claude/skills/`. Then fill in `AGENTS.md` with your team.

## Running the check in your existing CI

`init` adds `.github/workflows/oak-skills-check.yml`, which installs the dependencies and runs `oak-skills check` on every pull request. In a large repository, you can save a second install by running the check as a step in a CI job that has already installed them instead:

```yaml
- name: Check the synced agent skills
  run: pnpm exec oak-skills check
```

You can also run `pnpm exec oak-skills check` in your own pre-commit hook, for an earlier warning. `init` doesn't install hooks.

## What you end up with

| File                                     | What it's for                                                                                                  |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `oakSkills` in `package.json`            | Which skills the repository receives                                                                           |
| `.agents/skills/`                        | The skills themselves                                                                                          |
| `.claude/skills/`                        | A link to each skill, so Claude Code can see them                                                              |
| `AGENTS.md` and `CLAUDE.md`              | A starter guide to the repository for agents, for your team to fill                                            |
| `.github/workflows/oak-skills-check.yml` | Runs `oak-skills check` on every pull request, which fails if a synced skill has been edited or is out of date |
| `.github/workflows/oak-skills-sync.yml`  | Adds the updated skills to each skills update pull request                                                     |
| `.github/dependabot.yml`                 | Checks for new versions of the package every day                                                               |

## Associated documentation

- [`oak-skills init`](../../oak-skills-cli/oak-skills-init.md): everything `init` does, and how it handles files you already have
- [Choosing which shared skills you receive](../receiving-skills/choosing-which-shared-skills-you-receive.md): changing your groups later
- [Receiving a skills update](../receiving-skills/receiving-a-skills-update.md): what happens after each release
