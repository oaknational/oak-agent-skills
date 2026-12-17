---
'@oaknational/oak-agent-skills': patch
---

`oak-skills init` and the `oak-skills check` workflow template no longer recommend making the check a required status check. It runs on every pull request as an advisory check, and each repository decides whether to require it.
