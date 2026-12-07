# Deprecating a skill

Deprecate a skill when another skill replaces it. The old skill keeps working, but its description tells agents and people what to use instead, which gives repositories time to move before it's removed.

For example, if `oak-pr-create` were replaced by a new `oak-pr-open`. Every step in the diagram below runs in the central repository.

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
  accTitle: Deprecating a skill
  accDescr: In the central repository, you add the replacement skill, then mark the old skill as deprecated in its SKILL.md, regenerate the skills index, add a changeset, check it with pnpm validate and open a pull request. Once the skills maintainers approve and merge it, it's released, and agents see what replaces the old skill. After two minor releases or 60 days, whichever is later, the skills maintainers remove the old skill.

  subgraph central [Central repository]
    direction TB
    A["Add the replacement skill"]
    B["Mark the old skill as deprecated in its <code>SKILL.md</code>"]
    C["Regenerate the skills index and add a changeset<br/><code>pnpm readme:skills</code> <code>pnpm changeset</code>"]
    D["Check it and open a pull request<br/><code>pnpm validate</code>"]
    E{"Approved?"}
    F(["Released: agents see what replaces it"])
    W(["Two minor releases or 60 days pass"])
    X["Maintainers remove the old skill"]
  end

  A -->|then| B
  B -->|then| C
  C -->|then| D
  D -->|maintainers review| E
  E -->|changes requested: you update it| D
  E -->|yes| F
  F -->|wait| W
  W -->|whichever is later| X

  classDef you fill:#cae9ff,stroke:#1b4965,color:#0b2433;
  classDef auto fill:#1b4965,stroke:#0b2433,color:#ffffff;
  classDef decision fill:#ffd166,stroke:#7a5901,color:#1a1a1a;
  classDef external fill:#e0e0e0,stroke:#4a4a4a,color:#1a1a1a;
  class A,B,C,D,X you
  class F,W auto
  class E decision
  style central fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
```

_Rectangles are things you do, rounded boxes happen for you, and the diamond is a decision._

## Steps

1. Add the replacement first, or in the same pull request. `validate` checks that it exists.
2. In the old skill's `SKILL.md`, set `metadata.deprecated` to the replacement's name, and start the description with `Deprecated:`:

   ```yaml
   description: 'Deprecated: use oak-pr-open instead. ...'
   metadata:
     owner: '@oaknational/skills-maintainers'
     updated: '2026-12-06'
     deprecated: 'oak-pr-open'
   ```

   Set `metadata.updated` to today, as for any change to a skill.

3. Regenerate the skills index with `pnpm readme:skills`, and add a changeset with `pnpm changeset`.
4. Run `pnpm validate`, then open a pull request for the skills maintainers to review.

The skill can be removed after two minor releases or 60 days, whichever is later. The skills maintainers do this as part of a release, as [Removing a skill from the package](removing-a-skill-from-the-package.md) explains.

## Associated documentation

- [Deprecate a skill](../../writing-contributing-skills/contributing-a-skill.md#deprecate-a-skill): the rules for deprecating
- [Versioning](versioning.md): choosing the version bump
