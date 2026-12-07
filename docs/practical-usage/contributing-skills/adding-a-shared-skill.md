# Adding a shared skill

A shared skill works in any Oak repository, such as `oak-tdd` or `oak-pr-create`. You add one with a pull request in the central repository. `oak-skills promote --new` only proposes skills for a repository specific bundle.

For example, you're adding `oak-dependency-review`, a skill for reviewing new dependencies, which suits every repository. Every step runs in the central repository.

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
  accTitle: Adding a shared skill
  accDescr: In the central repository, you write the skill in skills/shared, add it to a group in groups.json, regenerate the skills index, add a changeset, check it with pnpm validate and open a pull request. Once the skills maintainers approve and merge it, and it's released, each repository in the skill's group receives it in its next skills update.

  subgraph central [Central repository]
    direction TB
    A["Write the skill in <code>skills/shared/</code>"]
    B["Add it to a group in <code>groups.json</code>"]
    C["Regenerate the skills index and add a changeset<br/><code>pnpm readme:skills</code> <code>pnpm changeset</code>"]
    D["Check it and open a pull request<br/><code>pnpm validate</code>"]
    F{"Approved?"}
    G(["Merged and released"])
  end
  DB{{Dependabot}}
  I["Each repository in the group merges its skills update"]

  A -->|then| B
  B -->|then| C
  C -->|then| D
  D -->|maintainers review| F
  F -->|changes requested: you update it| D
  F -->|yes| G
  G -->|new version| DB
  DB -->|opens update pull requests| I

  classDef you fill:#cae9ff,stroke:#1b4965,color:#0b2433;
  classDef auto fill:#1b4965,stroke:#0b2433,color:#ffffff;
  classDef decision fill:#ffd166,stroke:#7a5901,color:#1a1a1a;
  classDef external fill:#e0e0e0,stroke:#4a4a4a,color:#1a1a1a;
  class A,B,C,D,I you
  class G auto
  class F decision
  class DB external
  style central fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
```

_Rectangles are things you do, rounded boxes happen for you, the diamond is a decision, and the hexagon is a service outside the repositories._

## Steps

1. Create a branch.
2. Write the skill in `skills/shared/oak-dependency-review/SKILL.md`. A shared skill's name must start with `oak-`. [Contributing a skill](../../writing-contributing-skills/contributing-a-skill.md) covers naming, frontmatter and the description. Your agent can help with this: the repository's own `skill-authoring` skill holds the rules.
3. Add the skill to at least one group in `skills/shared/groups.json`. Only put it in `base` if it suits every repository:

   ```json
   "base": {
     "description": "Universal SDLC skills for every repository",
     "skills": ["oak-dependency-review", "oak-pr-create", "..."]
   }
   ```

4. Regenerate the skills index:

   ```sh
   pnpm readme:skills
   ```

   This adds the new skill to the shared skills table in `skills/README.md`.

5. Add a changeset with `pnpm changeset`. A new skill is a `minor` change, as [Versioning](../releasing-retiring-skills/versioning.md) explains.
6. Run the checks:

   ```sh
   pnpm validate
   pnpm lint:md
   pnpm spell
   ```

7. Open a pull request with a Conventional Commit title, such as `feat(oak-dependency-review): add a skill for reviewing new dependencies`. The skills maintainers review it.

Once it's released, every repository that receives the skill's group gets it in its next skills update.

## Associated documentation

- [Contributing a skill](../../writing-contributing-skills/contributing-a-skill.md): the full rules for writing a skill
- [Adding a group of shared skills](adding-a-group-of-shared-skills.md): when the skill needs a group of its own
