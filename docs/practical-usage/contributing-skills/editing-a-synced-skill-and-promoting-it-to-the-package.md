# Improving a skill in your repository and contributing it back to oak-agent-skills

The skills in your repository are local copies of the published ones, so an edit can't stay there if you want it to persist in the package: `oak-skills check` fails on it, and the next sync would overwrite it. Instead, make your edit, try it out, then send it to the package with `oak-skills promote`. Every repository that receives the skill gets your improvement in the next release.

For example, you've improved `oak-tdd` while working in Oak-Web-Application.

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
  accTitle: Improving a skill in your repository and contributing it back to oak-agent-skills
  accDescr: You edit a synced skill in your repository, preview the change with a dry run, and promote it with oak-skills promote. That opens a pull request in oak-agent-skills and puts back your synced copy. Once the skills maintainers approve and merge it, and it's released, Dependabot brings the improved skill back to your repository in a skills update.

  subgraph yours [Your repository]
    direction TB
    A["Edit the skill in <code>.agents/skills/</code> and try it out"]
    B["Preview the change<br/><code>pnpm exec oak-skills promote oak-tdd --dry-run</code>"]
    C["Promote it<br/><code>pnpm exec oak-skills promote oak-tdd</code>"]
    D(["Synced copy put back"])
    H["Review and merge the skills update"]
  end
  subgraph central [oak-agent-skills]
    direction TB
    E(["Pull request opened"])
    F{"Approved?"}
    G(["Merged and released"])
  end
  DB{{Dependabot}}

  A -->|ready to share| B
  B -->|looks right| C
  C -->|then| D
  C -->|opens| E
  E -->|maintainers review| F
  F -->|changes requested: you update it| E
  F -->|yes| G
  G -->|new version| DB
  DB -->|opens an update pull request| H

  classDef you fill:#cae9ff,stroke:#1b4965,color:#0b2433;
  classDef auto fill:#1b4965,stroke:#0b2433,color:#ffffff;
  classDef decision fill:#ffd166,stroke:#7a5901,color:#1a1a1a;
  classDef external fill:#e0e0e0,stroke:#4a4a4a,color:#1a1a1a;
  class A,B,C,H you
  class D,E,G auto
  class F decision
  class DB external
  style yours fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
  style central fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
```

_Rectangles are things you do, rounded boxes happen for you, the diamond is a decision, and the hexagon is a service outside the repositories._

## Steps

1. **In your repository:** edit the skill in `.agents/skills/oak-tdd/`, and try it out.
2. Preview what `promote` will send:

   ```sh
   pnpm exec oak-skills promote oak-tdd --dry-run
   ```

3. Promote it:

   ```sh
   pnpm exec oak-skills promote oak-tdd
   ```

   `promote` asks why you made the change, and how big a change it is. A wording change that doesn't change when the skill is used is a `patch`, which is the default.

4. `promote` opens a pull request in oak-agent-skills, then puts back the synced copy in your repository, so your own pull request still passes `oak-skills check`.

5. **In oak-agent-skills:** the skills maintainers review the pull request, and merge it.

6. **Back in your repository:** the next release brings your change back as part of the usual [skills update](../receiving-skills/receiving-a-skills-update.md).

## What you need

- The GitHub CLI, signed in with `gh auth login`.
- Write access to oak-agent-skills, which every Oak engineer has.
- No other problems with the skills: `pnpm exec oak-skills status` should report only your edit.

## Associated documentation

- [Editing a skill](../../oak-skills-cli/oak-skills-promote.md): everything `promote` does, its options and the version bumps
- [Improving a skill in oak-agent-skills](editing-a-skill-in-the-central-repository.md): the same change without `promote`, such as when your repository doesn't have the package yet
- [oak-skills promote stopped](../../troubleshooting/oak-skills-promote-stopped.md): what each message means
