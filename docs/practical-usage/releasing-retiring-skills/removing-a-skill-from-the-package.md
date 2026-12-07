# Removing a skill from the package

Removing a skill from the package takes it away from every repository that receives it. The steps depend on whether it's in a repository specific bundle or a shared skill.

If you only want a shared skill out of your own repository, you don't need to remove it from the package. Leave it out with `shared.exclude` instead, as [Choosing which shared skills you receive](../receiving-skills/choosing-which-shared-skills-you-receive.md#stopping-a-shared-skill-you-no-longer-want) explains.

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
  accTitle: Removing a skill from the package
  accDescr: If you only want a shared skill out of your own repository, you leave it out with shared.exclude instead. Otherwise, in the central repository, a skill in a repository specific bundle is deleted from skills/repos. A shared skill must be deprecated first, then once the deprecation period is over it's deleted from skills/shared and groups.json. Either way, you regenerate the skills index, add a changeset and open a pull request. Once it's released, each repository that received the skill merges its skills update, and oak-skills sync removes the skill.

  Q0{"Just unwanted in your repository?"}
  X["Leave it out with <code>shared.exclude</code> instead"]
  subgraph central [Central repository]
    direction TB
    Q{"Which kind of skill?"}
    B1["Delete it from <code>skills/repos/</code>"]
    S0{"Deprecation period over?"}
    S1["Deprecate it first"]
    S2["Delete it from <code>skills/shared/</code> and <code>groups.json</code>"]
    C["Regenerate the index, add a changeset and open a pull request"]
    R(["Merged and released"])
  end
  DB{{Dependabot}}
  U["Each repository that received it merges its skills update"]
  V(["<code>oak-skills sync</code> removes the skill"])

  Q0 -->|yes| X
  Q0 -->|no| Q
  Q -->|repository specific bundle| B1
  Q -->|shared| S0
  S0 -->|no| S1
  S1 -->|then wait| S0
  S0 -->|yes| S2
  B1 -->|then| C
  S2 -->|then| C
  C -->|approved| R
  R -->|new version| DB
  DB -->|opens update pull requests| U
  U -->|then| V

  classDef you fill:#cae9ff,stroke:#1b4965,color:#0b2433;
  classDef auto fill:#1b4965,stroke:#0b2433,color:#ffffff;
  classDef decision fill:#ffd166,stroke:#7a5901,color:#1a1a1a;
  classDef external fill:#e0e0e0,stroke:#4a4a4a,color:#1a1a1a;
  class X,B1,S1,S2,C,U you
  class R,V auto
  class Q0,Q,S0 decision
  class DB external
  style central fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
```

_Rectangles are things you do, rounded boxes happen for you, diamonds are decisions, and the hexagon is a service outside the repositories._

## A skill in your repository specific bundle

A skill in a repository specific bundle only reaches its own repository, so removing it affects nobody else. For example, Oak-Web-Application no longer needs `owa-routing`.

1. **In the central repository:** delete `skills/repos/owa/owa-routing/`.
2. Regenerate the skills index with `pnpm readme:skills`, and add a changeset with `pnpm changeset`. A change to a repository specific bundle is never `major`, because it only affects one repository.
3. Run `pnpm validate`, then open a pull request for the skills maintainers to review.

4. **In your repository:** the next skills update removes the skill when it syncs.

If it was the last skill in your repository specific bundle, the bundle no longer exists. Remove `repo` from your `oakSkills` settings in the same update, or `sync` stops because it can't find the bundle.

## A shared skill

Removing a shared skill is a breaking change, so [deprecate it](deprecating-a-skill.md) first and wait for the deprecation period to end. For example, `oak-pr-create` was deprecated in favour of `oak-pr-open`, and the period is over.

1. **In the central repository:** delete `skills/shared/oak-pr-create/`, and remove it from every group in `skills/shared/groups.json`.
2. Regenerate the skills index with `pnpm readme:skills`.
3. Add a changeset with `pnpm changeset`. Removing a shared skill is a breaking change, so mark the pull request title with `!`, such as `feat!: remove oak-pr-create`. [Versioning](versioning.md) explains how to record it.
4. Run `pnpm validate`, then open a pull request for the skills maintainers to review.

5. **In each repository that receives it:** the next skills update removes the skill when it syncs. If a repository names the skill in `shared.include` or `shared.exclude`, `sync` stops until the name is taken out.

## Associated documentation

- [`oak-skills sync`](../../oak-skills-cli/oak-skills-sync.md): how `sync` removes a skill a repository no longer receives
- [Versioning](versioning.md): choosing the version bump
