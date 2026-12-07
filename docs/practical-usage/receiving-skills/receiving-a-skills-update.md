# Receiving a skills update

When a new version of the package is released, Dependabot opens a pull request in your repository to update it, and a workflow automatically adds the updated skills to that pull request. You review it and merge it, like any other dependency update.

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
  accTitle: Receiving a skills update
  accDescr: When a new version is released from the central repository, Dependabot opens an update pull request in your repository. The sync workflow automatically adds a commit with the updated skills, and the checks run again, including oak-skills check. You read the release notes and review the sync commit. If there's no problem, you merge it. If there is, you stay on an older version.

  subgraph central [Central repository]
    direction TB
    A(["New version released"])
  end
  DB{{Dependabot}}
  subgraph yours [Your repository]
    direction TB
    B(["Update pull request opened"])
    C(["Sync workflow adds the updated skills"])
    D(["Checks run again, including <code>oak-skills check</code>"])
    E["Read the release notes and review the sync commit"]
    F{"Any problem?"}
    G["Merge the pull request"]
    H["Stay on an older version"]
  end

  A -->|new version| DB
  DB -->|opens| B
  B -->|automatically triggers| C
  C -->|triggers| D
  D -->|passing| E
  E -->|then| F
  F -->|no| G
  F -->|yes| H

  classDef you fill:#cae9ff,stroke:#1b4965,color:#0b2433;
  classDef auto fill:#1b4965,stroke:#0b2433,color:#ffffff;
  classDef decision fill:#ffd166,stroke:#7a5901,color:#1a1a1a;
  classDef external fill:#e0e0e0,stroke:#4a4a4a,color:#1a1a1a;
  class E,G,H you
  class A,B,C,D auto
  class F decision
  class DB external
  style yours fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
  style central fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
```

_Rectangles are things you do, rounded boxes happen for you, the diamond is a decision, and the hexagon is a service outside the repositories._

## What happens

For example, when version 0.4.0 is released:

1. Dependabot's next daily run opens a pull request in your repository, bumping `@oaknational/oak-agent-skills` from 0.3.0 to 0.4.0. Its description holds the release notes.
2. The `oak-skills sync` workflow syncs the skills on that pull request, and pushes a commit called `chore: sync agent skills [dependabot skip]`.
3. The pull request's checks run again on that commit, including `oak-skills check`.

## Steps

Every step runs in your repository.

1. Read the release notes in the pull request's description.
2. Review the sync commit. Its changes to `.agents/skills/` show exactly how each skill changed.
3. Merge once the checks pass.

Merge skills updates promptly: Dependabot stops rebasing a pull request after 30 days. Don't push commits of your own to it either. Dependabot stops rebasing if a commit doesn't have `[dependabot skip]` in its message.

## If something goes wrong

- **No pull request arrived:** see [No skills update pull request arrived](../../troubleshooting/no-skills-update-pull-request-arrived.md).
- **The pull request has no sync commit:** see [The sync workflow didn't run](../../troubleshooting/the-sync-workflow-didnt-run.md).
- **The new version causes a problem:** see [Staying on an older version](staying-on-an-older-version.md).

## Associated documentation

- [When to sync](../../oak-skills-cli/oak-skills-sync.md): the other times your repository syncs
- [Releasing](../releasing-retiring-skills/releasing-skills.md): how a new version gets published
