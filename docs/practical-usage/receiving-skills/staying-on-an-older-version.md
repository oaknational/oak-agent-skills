# Staying on an older version

If a release causes a problem in your repository, you can stay on an earlier version while it's fixed. You install the version you want, then tell Dependabot to skip the release that broke things.

For example, to stay on 0.3.0 and skip 0.4.0. Every step runs in your repository.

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
  accTitle: Staying on an older version
  accDescr: In your repository, you install the older version, pinned, sync the skills to match and commit. You comment on the update pull request to tell Dependabot to ignore that release, and Dependabot closes it. You raise a skill-feedback issue in the central repository. Once the problem is fixed and released, you tell Dependabot to stop ignoring the package, and skills updates arrive again.

  subgraph yours [Your repository]
    direction TB
    A["Install the older version, pinned<br/><code>pnpm add -D --save-exact @oaknational/oak-agent-skills@0.3.0</code>"]
    B["Sync and commit<br/><code>pnpm exec oak-skills sync</code>"]
    C["Comment on the update pull request<br/><code>@dependabot ignore @oaknational/oak-agent-skills minor version</code>"]
    X(["Dependabot closes that pull request"])
    G["Comment on a Dependabot pull request<br/><code>@dependabot unignore @oaknational/oak-agent-skills</code>"]
    H(["Skills updates arrive again"])
  end
  subgraph central [Central repository]
    direction TB
    E["Raise a <code>skill-feedback</code> issue"]
    F(["Problem fixed and released"])
  end

  A -->|then| B
  B -->|then| C
  C -->|then| X
  X -->|then| E
  E -->|maintainers fix it| F
  F -->|then| G
  G -->|then| H

  classDef you fill:#cae9ff,stroke:#1b4965,color:#0b2433;
  classDef auto fill:#1b4965,stroke:#0b2433,color:#ffffff;
  classDef decision fill:#ffd166,stroke:#7a5901,color:#1a1a1a;
  classDef external fill:#e0e0e0,stroke:#4a4a4a,color:#1a1a1a;
  class A,B,C,E,G you
  class X,F,H auto
  style yours fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
  style central fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
```

_Rectangles are things you do, and rounded boxes happen for you._

## Steps

1. Install the version you want at the repository root. In a pnpm workspace, add `--workspace-root`:

   ```sh
   pnpm add -D --save-exact @oaknational/oak-agent-skills@0.3.0
   ```

2. Sync the skills to match that version:

   ```sh
   pnpm exec oak-skills sync
   ```

   `sync` replaces the skills in `.agents/skills/` with that version's copies, adding or removing any that differ.

3. Commit `package.json`, the lockfile, `.agents/skills/` and `.claude/skills/` together.
4. On Dependabot's pull request for 0.4.0, comment:

   ```text
   @dependabot ignore @oaknational/oak-agent-skills minor version
   ```

   Dependabot closes the pull request and doesn't offer 0.4.0 again. Going from 0.3.0 to 0.4.0 is a minor version, so this example says `minor`. Use `patch` or `major` instead to match the release you're skipping.

5. Raise a `skill-feedback` issue in the central repository, saying what went wrong.

## Going back to the latest version

Once the problem is fixed, comment this on any Dependabot pull request to receive updates again:

```text
@dependabot unignore @oaknational/oak-agent-skills
```

To see what Dependabot is ignoring, comment `@dependabot show @oaknational/oak-agent-skills ignore conditions`.

## Associated documentation

- [Receiving a skills update](receiving-a-skills-update.md): how updates normally arrive
- [Troubleshooting oak-skills](../../troubleshooting/README.md): other problems with syncing and updates
