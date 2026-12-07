# Skill links were checked out as text files

The entries in `.claude/skills/` are symbolic links to the skills in `.agents/skills/`. If your git client or file system doesn't support symbolic links, each one appears as a small text file holding a path, and Claude Code can't load the skill.

## Fixing it

1. Check that git's `core.symlinks` setting is `true`:

   ```sh
   git config core.symlinks
   ```

2. Clone the repository again, so git creates the links properly.

Windows without symbolic link support isn't supported.

## Associated documentation

- [Skills work in every agent](../writing-contributing-skills/skill-authoring-standard.md#skills-work-in-every-agent): why each skill is in both `.agents/skills/` and `.claude/skills/`
