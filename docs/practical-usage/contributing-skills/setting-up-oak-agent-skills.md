# Setting up oak-agent-skills

Do this once, before you change anything in the oak-agent-skills repository on your own machine. For a small change to a skill, you can skip it and [use GitHub's web editor](editing-a-skill-in-the-central-repository.md#without-setting-up-locally) instead.

## Steps

1. Use Node 24.22.1 or a later Node 24. With nvm, run this in the repository:

   ```sh
   nvm install
   ```

   `.nvmrc` names Node 24, so this installs the latest Node 24 and switches to it. Earlier versions of Node 24 trust a compromised certificate authority, and pnpm refuses to run on them here.

2. Turn on Corepack, which runs the pnpm version the repository pins, then check which pnpm runs:

   ```sh
   corepack enable
   pnpm --version
   ```

   It should print `11.2.0`, the version in `packageManager` in `package.json`. If it prints another version, a pnpm you installed some other way comes first on your `PATH`. This can happen if you update pnpm globally after enabling Corepack, such as with `npm install -g pnpm`, `pnpm self-update` or Homebrew. To see every pnpm on your `PATH`, in order:

   ```sh
   which -a pnpm
   ```

   The first should link to `corepack/dist/pnpm.js`. If it doesn't, remove the other pnpm, run `corepack enable` again and check `pnpm --version`. Until then, `corepack pnpm` runs the pinned version.

3. Install the tools the checks use. They're command-line programs, not npm packages, so install them with Homebrew or your system's package manager:

   ```sh
   brew install gitleaks lychee actionlint zizmor
   ```

   | Tool                  | Used by                                 |
   | --------------------- | --------------------------------------- |
   | gitleaks              | The pre-commit hook, and `pnpm secrets` |
   | lychee                | `pnpm links`                            |
   | actionlint and zizmor | `pnpm workflows`                        |

   You need gitleaks to commit, because the pre-commit hook stops a commit when it can't scan for secrets. The other three only run checks locally, and CI runs all four on every pull request.

4. Install the dependencies, which also installs the git hooks that check each commit:

   ```sh
   pnpm install
   ```

   The first install warns that it failed to create the `oak-skills` command, because the command runs `dist/cli.js`, which only exists after a build. That's expected, and none of the checks need it.

5. Check it works:

   ```sh
   pnpm validate
   ```

   It should end with `no problems`.

`AGENTS.md` lists every command, such as the tests, the type check and the linters.

## Running the oak-skills command

To run the `oak-skills` command itself, build it, then link it once:

```sh
pnpm build
pnpm rebuild
pnpm exec oak-skills --help
```

`pnpm rebuild` creates the link the first install couldn't. After that, `pnpm build` alone keeps it up to date.

## If pnpm asks you to approve a package

pnpm 12 can list `@oaknational/oak-agent-skills (local)` under "Packages awaiting approval", and suggest `pnpm approve`. Don't approve it.

pnpm 12 offers to link the skills a dependency ships into folders such as `.claude/skills/`. This repository depends on itself, so pnpm finds the package's own skills. Approving them changes `pnpm-workspace.yaml` and adds links that don't belong here. The prompt also means pnpm 12 is running instead of the pinned version, so go back to step 2.

If you've already approved it, undo the changes:

```sh
git restore pnpm-workspace.yaml
rm .claude/skills/.gitignore .claude/skills/oak-*
```

`git status` should then show no changes.

If you've used pnpm 12 before, pnpm 11 may also warn that it ignored `globalPackagesConfig` in your global `config.yaml`. pnpm 12 writes that setting, and it's safe to leave.

## Associated documentation

- [Improving a skill in oak-agent-skills](editing-a-skill-in-the-central-repository.md): making a change once you're set up
- [Contributing](../../../CONTRIBUTING.md): how pull requests work here
