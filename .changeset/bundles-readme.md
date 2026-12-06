---
'@oaknational/oak-agent-skills': patch
---

`skills/` and `skills/repos/` now each have a README: the first explains shared skills, bundles and groups, and the second how a repository bundle is laid out, received and created. `oak-skills validate` allows a `README.md` in both folders, and `sync` doesn't count the one in `skills/repos/` as a bundle.
