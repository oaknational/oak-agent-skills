# Dependabot stopped rebasing a pull request

Dependabot keeps its pull requests up to date with your default branch, but it stops when:

- the pull request hasn't merged within 30 days, so merge skills updates promptly;
- someone pushed a commit to it without `[dependabot skip]` in the message. The sync workflow's commit includes it, so the sync never causes this.

## Bringing it up to date

In your repository, comment this on the pull request:

```text
@dependabot recreate
```

Dependabot rebuilds the pull request from scratch, overwriting any edits, and the sync workflow runs again.

## Associated documentation

- [Receiving a skills update](../practical-usage/receiving-skills/receiving-a-skills-update.md): what normally happens after a release
