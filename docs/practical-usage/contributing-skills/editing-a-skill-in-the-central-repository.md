# Improving a skill in oak-agent-skills

You can change any published skill with a pull request in oak-agent-skills. Use this when your repository doesn't have the package yet, or when you'd rather work here. If your repository already receives the skill, [improving it in your repository and contributing it back](editing-a-synced-skill-and-promoting-it-to-the-package.md) does steps 4 and 6 for you.

For example, you want `oak-tdd` to warn against tests that only check a button exists, rather than what happens when someone clicks it. Every step runs in oak-agent-skills.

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
  accTitle: Improving a skill in oak-agent-skills
  accDescr: In oak-agent-skills, you edit the skill, set its updated date, add a changeset, check it with pnpm validate and open a pull request. Once the skills maintainers approve and merge it, and it's released, each repository that receives the skill gets the change in its next skills update.

  subgraph central [oak-agent-skills]
    direction TB
    A["Edit the skill in <code>skills/shared/</code>"]
    B["Set its updated date and add a changeset<br/><code>pnpm changeset</code>"]
    C["Check it and open a pull request<br/><code>pnpm validate</code>"]
    F{"Approved?"}
    G(["Merged and released"])
  end
  DB{{Dependabot}}
  I["Each repository that receives the skill merges its skills update"]

  A -->|then| B
  B -->|then| C
  C -->|maintainers review| F
  F -->|changes requested: you update it| C
  F -->|yes| G
  G -->|new version| DB
  DB -->|opens update pull requests| I

  classDef you fill:#cae9ff,stroke:#1b4965,color:#0b2433;
  classDef auto fill:#1b4965,stroke:#0b2433,color:#ffffff;
  classDef decision fill:#ffd166,stroke:#7a5901,color:#1a1a1a;
  classDef external fill:#e0e0e0,stroke:#4a4a4a,color:#1a1a1a;
  class A,B,C,I you
  class G auto
  class F decision
  class DB external
  style central fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
```

_Rectangles are things you do, rounded boxes happen for you, the diamond is a decision, and the hexagon is a service outside the repositories._

## Steps

1. If you haven't worked in oak-agent-skills before, follow [Setting up oak-agent-skills](setting-up-oak-agent-skills.md) once.
2. Create a branch from `main`.
3. Edit the skill. A shared skill is in `skills/shared/`, such as `skills/shared/oak-tdd/`, and a skill in a repository specific bundle is in `skills/repos/<code>/`. The change can be in `SKILL.md` or in a file in the skill's `references/` folder. The [skill rules](../../writing-contributing-skills/skill-rules.md) cover what belongs in a skill.
4. In the skill's `SKILL.md`, set `metadata.updated` to today's date, whichever of its files you changed:

   ```yaml
   metadata:
     owner: '@oaknational/skills-maintainers'
     updated: '2026-12-17'
   ```

5. If you changed the skill's `description`, regenerate the skills index, because it lists every description:

   ```sh
   pnpm readme:skills
   ```

6. Add a changeset with `pnpm changeset`. Choose the bump, and write a one-line summary for the changelog. A wording change that doesn't change when the skill is used is a `patch`. [Versioning](../releasing-retiring-skills/versioning.md) covers the other cases, such as a change to the description that changes when the skill is used.
7. Run the checks:

   ```sh
   pnpm validate
   pnpm lint:md
   pnpm spell
   ```

8. Open a pull request with a Conventional Commit title, such as `fix(oak-tdd): prefer tests of what users can do`. The skills maintainers review it.

Once it's released, every repository that receives the skill gets the change in its next [skills update](../receiving-skills/receiving-a-skills-update.md).

## Without setting up locally

For a small change, you can use GitHub's web editor instead:

1. Edit the skill's file on GitHub, and choose to commit it to a new branch.
2. On that branch, set `metadata.updated` in the skill's `SKILL.md`, as in step 4.
3. Add a changeset file in `.changeset/`, with a short name such as `oak-tdd-user-tests.md`:

   ```md
   ---
   '@oaknational/oak-agent-skills': patch
   ---

   `oak-tdd` prefers tests of what users can do over tests that only check an element exists.
   ```

4. Open the pull request. CI runs the same checks as the git hooks, and tells you if anything needs fixing.

## Associated documentation

- [Skill rules](../../writing-contributing-skills/skill-rules.md): the full rules for writing a skill
- [Versioning](../releasing-retiring-skills/versioning.md): which bump a change needs
- [Improving a skill in your repository and contributing it back to oak-agent-skills](editing-a-synced-skill-and-promoting-it-to-the-package.md): the same change from a repository that receives the skill
