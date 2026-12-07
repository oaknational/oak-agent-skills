# Adding a group of shared skills

A group is a named list of shared skills that repositories subscribe to, such as `base` for every repository and `frontend` for repositories with an interface. Add a group when some shared skills suit one kind of repository but not the others.

A shared skill works the same way in any repository, but that doesn't mean every repository needs it. For example, `oak-accessibility-review` helps a repository that renders pages for people, but means nothing to one that only serves an API. Every skill a repository receives adds its description to the list agents read at the start of each session, so a skill that doesn't fit takes up space and can be picked up for the wrong request. Groups let each repository take only the shared skills that fit it.

A group is usually added along with its first skill. For example, you're adding `oak-api-review` for repositories that serve an API, in a new `backend` group.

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
  accTitle: Adding a group of shared skills
  accDescr: In the central repository, you add the group, with its first skill, to skills/shared/groups.json, regenerate the skills index, add a changeset, check it with pnpm validate and open a pull request. Once the skills maintainers approve and merge it, and it's released, each repository that wants the group merges its skills update, adds the group to oakSkills.shared.groups, then syncs and commits.

  subgraph central [Central repository]
    direction TB
    A["Add the group, with its first skill, to <code>groups.json</code>"]
    B["Regenerate the skills index and add a changeset<br/><code>pnpm readme:skills</code> <code>pnpm changeset</code>"]
    C["Check it and open a pull request<br/><code>pnpm validate</code>"]
    E{"Approved?"}
    F(["Merged and released"])
  end
  DB{{Dependabot}}
  subgraph yours [Each repository that wants the group]
    direction TB
    G["Merge the skills update"]
    H["Add the group to <code>oakSkills.shared.groups</code>"]
    I["Sync and commit<br/><code>pnpm exec oak-skills sync</code>"]
  end

  A -->|then| B
  B -->|then| C
  C -->|maintainers review| E
  E -->|changes requested: you update it| C
  E -->|yes| F
  F -->|new version| DB
  DB -->|opens an update pull request| G
  G -->|then| H
  H -->|then| I

  classDef you fill:#cae9ff,stroke:#1b4965,color:#0b2433;
  classDef auto fill:#1b4965,stroke:#0b2433,color:#ffffff;
  classDef decision fill:#ffd166,stroke:#7a5901,color:#1a1a1a;
  classDef external fill:#e0e0e0,stroke:#4a4a4a,color:#1a1a1a;
  class A,B,C,G,H,I you
  class F auto
  class E decision
  class DB external
  style yours fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
  style central fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
```

_Rectangles are things you do, rounded boxes happen for you, the diamond is a decision, and the hexagon is a service outside the repositories._

## Steps

1. **In the central repository:** add the group to `skills/shared/groups.json`. Its name uses lowercase letters, digits and hyphens:

   ```json
   "backend": {
     "description": "Repositories that serve an API",
     "skills": ["oak-api-review"]
   }
   ```

2. Regenerate the skills index:

   ```sh
   pnpm readme:skills
   ```

   This shows the new group against its skills in `skills/README.md`.

3. Add a changeset with `pnpm changeset`. A new group is a `minor` change, as [Versioning](../releasing-retiring-skills/versioning.md) explains.
4. Run `pnpm validate`, then open a pull request for the skills maintainers to review.

5. **In each repository that wants the group, once it's released:** add `"backend"` to `oakSkills.shared.groups`, run `pnpm exec oak-skills sync`, which adds the group's skills to `.agents/skills/`, and commit the result.

## Moving skills between groups

Moving a skill out of a group takes it away from every repository that relied on that group, so it's a breaking change. [Versioning](../releasing-retiring-skills/versioning.md) explains how to record it.

## Associated documentation

- [About skills](../../oak-skills-cli/about-skills.md): how groups fit with shared skills and repository specific bundles
- [Add the skill to a group](../../writing-contributing-skills/contributing-a-skill.md#add-the-skill-to-a-group): the rules for groups
