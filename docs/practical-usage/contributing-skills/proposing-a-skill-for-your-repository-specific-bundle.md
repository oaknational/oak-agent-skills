# Proposing a skill for your repository specific bundle

A skill that only makes sense in your repository belongs in a repository specific skill bundle: `skills/repos/<repository-shortcode>/` in the central repository. You draft the skill's folder, with its `SKILL.md`, in your repository's `.agents/skills/` folder. Then `oak-skills promote --new` proposes that folder for your bundle, as a pull request in the central repository.

Each repository has a code of two to four lowercase letters, such as `owa` for Oak-Web-Application. The skills maintainers choose it when the repository proposes its first skill. `oak` is reserved for shared skills. Every skill in a repository specific bundle must start with its code and a hyphen, so a routing skill for Oak-Web-Application is called `owa-routing`.

For example, Oak-Web-Application adds a skill for its routing conventions, `owa-routing`.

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
  accTitle: Proposing a skill for your repository specific bundle
  accDescr: In your repository, you draft the skill. If your repository already has a repository specific bundle, you propose it with oak-skills promote --new. If not, you get a code from the skills maintainers and propose it with promote --new --repo and that code. Either way, promote opens a pull request in the central repository and removes your local draft. Once the maintainers approve and merge it, and it's released, Dependabot brings it to your repository. For a bundle's first skill, you then set repo in oakSkills and sync.

  subgraph yours [Your repository]
    direction TB
    A["Draft the skill in <code>.agents/skills/</code>"]
    Q{"Has a repository specific bundle?"}
    K["Get a code from the skills maintainers"]
    P1["Propose it<br/><code>pnpm exec oak-skills promote owa-routing --new</code>"]
    P2["Propose it with the code<br/><code>pnpm exec oak-skills promote ora-lint-rules --new --repo ora</code>"]
    D(["Local draft removed"])
    H["Merge the skills update"]
    J["Set <code>repo</code> in <code>oakSkills</code>, then sync"]
  end
  subgraph central [Central repository]
    direction TB
    E(["Pull request opened"])
    F{"Approved?"}
    G(["Merged and released"])
  end
  DB{{Dependabot}}

  A -->|then| Q
  Q -->|yes| P1
  Q -->|no| K
  K -->|then| P2
  P1 -->|opens| E
  P2 -->|opens| E
  P1 -->|then| D
  P2 -->|then| D
  E -->|maintainers review| F
  F -->|changes requested: you update it| E
  F -->|yes| G
  G -->|new version| DB
  DB -->|opens an update pull request| H
  H -->|first skill only| J

  classDef you fill:#cae9ff,stroke:#1b4965,color:#0b2433;
  classDef auto fill:#1b4965,stroke:#0b2433,color:#ffffff;
  classDef decision fill:#ffd166,stroke:#7a5901,color:#1a1a1a;
  classDef external fill:#e0e0e0,stroke:#4a4a4a,color:#1a1a1a;
  class A,K,P1,P2,H,J you
  class D,E,G auto
  class Q,F decision
  class DB external
  style yours fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
  style central fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
```

_Rectangles are things you do, rounded boxes happen for you, diamonds are decisions, and the hexagon is a service outside the repositories._

## Steps

1. **In your repository:** draft the skill in `.agents/skills/owa-routing/SKILL.md`. Its name must start with your repository's code and a hyphen. Follow [Contributing a skill](../../writing-contributing-skills/contributing-a-skill.md) when you write it.
2. Check that `oakSkills.repo` in the root `package.json` is `"owa"`.
3. Preview the proposal, then send it:

   ```sh
   pnpm exec oak-skills promote owa-routing --new --dry-run
   pnpm exec oak-skills promote owa-routing --new
   ```

   `promote` opens a pull request that adds the skill to `skills/repos/owa/` in the central repository, then removes your local draft.

4. **In the central repository:** the skills maintainers review the pull request, and merge it.

5. **Back in your repository:** the next release brings the skill to your repository as part of the usual [skills update](../receiving-skills/receiving-a-skills-update.md).

## Your repository's first skill

If your repository has no repository specific bundle yet, it has no code either. For example, oak-resource-adapter proposes its first skill, `ora-lint-rules`:

1. Ask the skills maintainers for a code, such as `ora` for oak-resource-adapter.
2. In your repository, draft the skill in `.agents/skills/ora-lint-rules/`.
3. Propose it, passing the code with `--repo`:

   ```sh
   pnpm exec oak-skills promote ora-lint-rules --new --repo ora
   ```

   As well as the skill, the pull request adds a line for `skills/repos/ora/` to the central repository's `CODEOWNERS`, and adds `ora` to its spelling list.

4. In the pull request, add your team to the new `CODEOWNERS` line.
5. Once your repository has updated to a release with the skill in it, set `"repo": "ora"` in `oakSkills`, run `pnpm exec oak-skills sync`, and commit the result.

## Associated documentation

- [The bundles README](../../../skills/repos/README.md): how a repository specific bundle is laid out
- [Proposing a new skill](../../oak-skills-cli/oak-skills-promote.md#what-it-does): the details of `promote --new`
