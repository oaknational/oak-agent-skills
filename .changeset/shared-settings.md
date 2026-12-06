---
'@oaknational/oak-agent-skills': minor
---

The `oakSkills` settings now mirror the package's `skills/shared/` and `skills/repos/` folders: the shared-skill settings sit under `shared`, profiles are now called groups, and `repo` gives the repository's code to receive its bundle, in place of `bundle`: `{ "shared": { "groups": [...], "include": [...], "exclude": [...] }, "repo": "owa" }`. `init` writes this shape and takes `--group` to add a group, and `init` and `promote --new` take `--repo` in place of `--bundle`.
