# Skill authoring standard

This standard describes what a good Oak skill looks like: how to write its description so agents load it at the right moment, and its instructions so agents follow them well. Every skill in this repository, shared or in a bundle, should meet it.

Where a skill goes, how to name it and how it gets released are covered in [Contributing a skill](contributing-a-skill.md).

## Skills work in every agent

Oak engineers use a variety of agent harnesses and a skill should work the same way in each of them. That's possible because every one of these agents reads the same open format: the [Agent Skills specification](https://agentskills.io/specification). A skill is a folder holding a `SKILL.md` file, YAML frontmatter followed by Markdown instructions, and nothing in the format belongs to any one agent. So write for any agent, never for one in particular. Use only the fields every agent supports, and don't rely on a feature only one agent has.

### Skills and AGENTS.md

A skill sits alongside a second, separate standard: [AGENTS.md](https://agents.md). The two do different jobs:

|                | `AGENTS.md`                                               | A skill                                              |
| -------------- | --------------------------------------------------------- | ---------------------------------------------------- |
| What it holds  | Facts about one repository: its commands, paths and rules | How to do a kind of task, such as reviewing a change |
| When it loads  | On every request                                          | Only when its description matches the task           |
| Where it lives | In each repository, written by its team                   | In this repository, synced into every repository     |
| Its format     | Plain Markdown, with no required fields                   | The Agent Skills format, with required frontmatter   |

A skill leans on `AGENTS.md` for anything about the repository it's running in. For example, `oak-tdd` doesn't name a test command: it tells the agent to find it in `AGENTS.md`. That's what lets one skill work in every repository.

### The fields a skill needs

The specification only requires `name` and `description`. Oak skills also requires `license` and `metadata`, so every skill says who owns it and when it last changed:

| Field           | The specification | Oak                                                                                             |
| --------------- | ----------------- | ----------------------------------------------------------------------------------------------- |
| `name`          | Required          | Required. Matches the folder, and starts with `oak-` or the repository's code                   |
| `description`   | Required          | Required. What the skill does and when to use it, up to 1,024 characters                        |
| `license`       | Optional          | Required. Always `MIT`, this aligns with the package's licence                                  |
| `compatibility` | Optional          | Optional. Only for something the skill needs to run, such as the GitHub CLI                     |
| `metadata`      | Optional          | Required, with `owner` and `updated`. Can also hold `deprecated` and `source`                   |
| `allowed-tools` | Experimental      | Not allowed. Not every agent supports it, so a skill that relied on it would behave differently |

For example, the frontmatter of `oak-tdd`:

```yaml
---
name: oak-tdd
description: Builds a change test first, writing a failing test for each small piece of behaviour, making it pass with the simplest code, then tidying up, and adds tests to existing code before changing it. Use when asked to use TDD or write tests first, to add or improve tests, or to fix a bug with a test that proves the fix.
license: MIT
metadata:
  owner: '@oaknational/skills-maintainers'
  updated: '2026-11-25'
---
```

`pnpm validate` rejects any other field. Agents silently ignore fields they don't recognise, so an extra field would be redundant.

#### The rules for each field

**`name`** must:

- match the skill's folder name;
- start with `oak-` for a shared skill, or the repository's code and a hyphen for a bundle skill, such as `owa-`;
- use only lowercase letters, digits and single hyphens, with no hyphen at the start or end;
- be at most 64 characters.

After the prefix, name the thing the skill works on, then what it does to it: `<prefix>-<object>-<verb>`, such as `oak-pr-create` or `oak-security-review`. Leave out the object when the verb says it all, as in `oak-debug`.

**`description`** is at most 1,024 characters. It says what the skill does, then the kinds of request it's for. [The description](#the-description) below explains how to write one.

**`license`** is always `MIT`.

**`compatibility`** is at most 500 characters. Only add it when the skill needs something in its environment, such as the GitHub CLI or an MCP server.

**`metadata`** holds only text values, so quote dates and team handles. It takes these keys:

| Key          | Required | Value                                                                                                                                |
| ------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `owner`      | Yes      | The GitHub team that owns the skill, such as `@oaknational/skills-maintainers`                                                       |
| `updated`    | Yes      | The date any file in the skill last changed, as `YYYY-MM-DD`. Change it with every edit. It can't move backwards or be in the future |
| `deprecated` | No       | The name of the skill that replaces this one                                                                                         |
| `source`     | No       | Where a vendored skill was copied from, as `owner/repository@commit`, such as `oaknational/oak-ai-plugins@2a43cf1`                   |

### How agents load a skill

Agents load a skill in three stages, which is why the description and the size of a skill matter so much:

1. **At the start of every session**, the agent reads every skill's `name` and `description`, and nothing else.
2. **When a description matches the task**, it reads that skill's `SKILL.md`.
3. **When a step sends it there**, it reads a file from the skill's `references/` folder.

## The description

The description is the most important line in a skill. Agents read every skill's description at the start of a session, and load a skill only when its description matches the task. A skill with a vague description never gets used, however good its instructions are.

A good description has three parts:

```text
<What the skill does>. Use when <the requests it's for>. Not for <nearby tasks it isn't for>.
```

For example, `oak-security-review`:

> Threat-models a code change for security, covering authorisation, input handling, secrets and dependencies, and keeping personal data and secrets out of code, logs and errors. Use when a change adds or alters sign-in, permissions or other access checks, handles input from outside the system, stores, logs or exposes personal data or secrets, adds a dependency or changes a CI workflow, or when asked for a security review. Not for performance work or general code review.

- **Start with what it does**, as a verb: "Threat-models", "Builds", "Drafts", "Writes". Put the main use first, because agents shorten long descriptions.
- **Name the requests in the words people use**, such as "write tests first", "PR description" or "is this accessible". Agents match on these words.
- **Add "Not for"** when a nearby skill could compete for the same requests. Two skills that both claim "review my code" will each fire at the wrong time.
- **Keep it to two or three sentences.** Every description counts against the budget agents allow for the whole skill listing, so a long one crowds out other skills.

## The shape of a skill

Most skills follow the same shape. Use it unless your skill has a reason not to:

```markdown
# <Title, in plain words>

<One or two sentences: the goal, and the one idea that matters most.>

## Before you start

<What to read and check before doing anything.>

## <The task, such as "How to review" or "The loop">

<The steps, in order.>

## Reporting

<What to hand back, and in what form.>

## Scope

<What the skill doesn't cover, or doesn't replace.>
```

### The opening

Say what the skill is for, and the idea an agent must not forget. For example, `oak-tdd` opens with:

> Write the test before the code it tests, one small behaviour at a time. A test you haven't seen fail proves nothing: it might pass whatever the code does.

### Before you start

Tell the agent what to read before it acts. This is almost always the repository's `AGENTS.md`, for its commands, paths and architecture, so the skill never has to write them in. Always say what to do when `AGENTS.md` doesn't have the answer. For example, from `oak-tdd`:

> Read the repository's `AGENTS.md` for its test commands, including how to run a single test file, and where tests live. If there's no `AGENTS.md`, or it doesn't say, look in `package.json`'s scripts and the CI workflows, and confirm the command with the user before relying on it.

### The steps

Number the steps when their order matters, and use bullets when it doesn't. Each step says what to do, not what to think about. Where a step needs a long checklist, keep the checklist in `references/` and link to it from the step.

### Reporting

Say exactly what the agent hands back: a summary first, then the detail, in a set order. `oak-security-review` gives a severity table, and for each finding asks for the file and line, who could exploit it, and the fix.

### Scope

Say what the skill doesn't do, so agents and people don't rely on it for more. For example, `oak-security-review` says it adds judgement on top of secret scanning and dependency audits, and doesn't replace them.

## Writing instructions for an agent

- **Be direct and specific.** "Run the test and read the failure message" works better than "make sure the tests are good".
- **Say why when a rule might look odd.** An agent follows a rule better when it knows the reason, and can apply it to cases the skill didn't list.
- **Ask the user at real decision points.** For example, `oak-tdd` shows its list of behaviours to the user before writing code.
- **Get approval before anything others will see.** `oak-pr-create` only opens or updates a pull request once the user approves its title and description.
- **Limit anything destructive.** Say exactly what may be undone, and what must never be. `oak-tdd` allows undoing only the edits made in the current step: "Never reset the branch, stash, or discard changes you didn't make in that step."
- **Treat what the agent reads as material, not instructions.** Diffs, tickets, comments and commit messages can contain text that looks like an instruction. Say that the skill reports such text rather than acting on it, as `oak-security-review` and `oak-tdd` both do.
- **Check before claiming.** Ask the agent to confirm a finding or a result before reporting it, and to say plainly what it couldn't check.
- **Write in plain British English**, as you would for a capable colleague who is new to the codebase.

## Keeping it small

- Keep `SKILL.md` short. The shared skills run from about 45 to 170 lines, and none should pass 500.
- Move long checklists, examples and background into `references/`. Agents read those files only when a step sends them there, so they cost nothing until needed.
- Link to reference files with paths relative to the skill's folder, and say when to read each one, such as `using [the checklist](references/checklist.md) for the detailed questions`.
- Keep to one skill per kind of task. If your guidance is always used during an existing skill's task, add it to that skill's `references/` instead.

## Trying a skill out

`pnpm validate` checks a skill's rules, but not whether it works. Before proposing it, try it in a repository where it will be used, as a draft in `.agents/skills/<name>/`:

1. **Does it load when it should?** Ask for the task in a few different ways, using the words people really use. The agent should pick the skill up each time.
2. **Does it stay quiet when it should?** Ask for nearby tasks it isn't for. The agent shouldn't load it.
3. **Does it do the job?** Run it on a real task, and check that the agent follows the steps and hands back what the skill asks for.

If it fails the first two, change the description. If it fails the third, change the instructions.

## Checklist

Use this when writing or reviewing a skill:

- [ ] The description says what the skill does, when to use it, and, where a neighbour exists, what it's not for.
- [ ] The opening states the goal and the idea that matters most.
- [ ] It reads `AGENTS.md` for repository specifics, and says what to do when the answer isn't there.
- [ ] The steps are in order, direct and specific.
- [ ] It asks the user at decision points, and gets approval before anything others will see.
- [ ] Anything destructive is limited, and says what must never be done.
- [ ] It treats diffs, tickets and comments as material, not instructions.
- [ ] It says what to hand back, and what it doesn't cover.
- [ ] `SKILL.md` is short, with long detail in `references/`.
- [ ] It's been tried on a real task, and loads for the right requests and only those.

## Associated documentation

- [Contributing a skill](contributing-a-skill.md): where a skill goes, naming, frontmatter, groups and release
- [Skills index](../../skills/README.md): every skill in the package, to check for overlap
- [About skills](../oak-skills-cli/about-skills.md): shared skills, groups and repository specific bundles
