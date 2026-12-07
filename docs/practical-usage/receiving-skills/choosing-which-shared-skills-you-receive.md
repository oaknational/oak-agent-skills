# Choosing which shared skills you receive

Your repository chooses its shared skills in the `oakSkills.shared` property of its root `package.json`. You pick whole groups, then add or drop single skills.

For example, Oak-Web-Application receives the `base` and `frontend` groups, but leaves out `oak-sos-draft`:

```json
{
  "oakSkills": {
    "shared": {
      "groups": ["base", "frontend"],
      "include": [],
      "exclude": ["oak-sos-draft"]
    },
    "repo": "owa"
  }
}
```

| Key              | What it does                                                        |
| ---------------- | ------------------------------------------------------------------- |
| `shared.groups`  | The groups of shared skills to receive                              |
| `shared.include` | Single shared skills to receive as well, beyond your groups         |
| `shared.exclude` | Shared skills to leave out, even though one of your groups has them |

Your repository receives the skills in its groups, plus `include`, minus `exclude`. Its repository specific bundle, named by `repo`, always arrives whole: `include` and `exclude` only apply to shared skills.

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
  accTitle: Choosing which shared skills you receive
  accDescr: In your repository, you find the groups and skills you want in the skills index, edit oakSkills.shared in package.json, and run oak-skills sync. If a name doesn't exist, sync stops, lists the names that do, and changes nothing, so you fix the name. Otherwise sync adds and removes skills in .agents/skills to match, and you commit the result.

  subgraph yours [Your repository]
    direction TB
    A["Find groups and skills in the skills index"]
    B["Edit <code>oakSkills.shared</code> in <code>package.json</code>"]
    C["Sync the skills<br/><code>pnpm exec oak-skills sync</code>"]
    D{"Every name known?"}
    E(["Sync stops and lists the names that exist"])
    F(["Skills added and removed in <code>.agents/skills/</code>"])
    G["Commit <code>package.json</code> and the skill folders"]
  end

  A -->|then| B
  B -->|then| C
  C -->|checks| D
  D -->|no| E
  E -->|fix the name| B
  D -->|yes| F
  F -->|then| G

  classDef you fill:#cae9ff,stroke:#1b4965,color:#0b2433;
  classDef auto fill:#1b4965,stroke:#0b2433,color:#ffffff;
  classDef decision fill:#ffd166,stroke:#7a5901,color:#1a1a1a;
  classDef external fill:#e0e0e0,stroke:#4a4a4a,color:#1a1a1a;
  class A,B,C,G you
  class E,F auto
  class D decision
  style yours fill:#ffffff,stroke:#4a4a4a,color:#1a1a1a
```

_Rectangles are things you do, rounded boxes happen for you, and the diamond is a decision._

## Steps

Every step runs in your repository.

1. Find the groups and skills you want in the [skills index](../../../skills/README.md). It lists every skill with its group or repository specific bundle.
2. Edit `oakSkills.shared` in the root `package.json`.
3. Sync the skills:

   ```sh
   pnpm exec oak-skills sync
   ```

4. `sync` adds the skills your repository now receives to `.agents/skills/`, with a link to each in `.claude/skills/`, and removes any it no longer receives. Commit `package.json`, `.agents/skills/` and `.claude/skills/` together.

A typo in `oakSkills` can't drop a skill by accident. If a group or skill name there doesn't exist in your installed version, `sync` stops, lists the names that do, and changes nothing.

## Stopping a shared skill you no longer want

Add its name to `shared.exclude`, or take it out of `shared.include`, then sync and commit. `sync` deletes the skill from your repository, and other repositories keep it.

To drop a skill from your own repository specific bundle, it has to be removed from the package itself. [Removing a skill from the package](../releasing-retiring-skills/removing-a-skill-from-the-package.md) explains how.

## Associated documentation

- [About skills](../../oak-skills-cli/about-skills.md): shared skills, groups and repository specific bundles
- [Choosing your skills](../../oak-skills-cli/oak-skills-sync.md#settings): the `oakSkills` settings in full
