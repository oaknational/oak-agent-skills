import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { BUNDLE_CODE, findSkills } from './central-repo.ts';
import { checkCodeowners } from './codeowners.ts';
import { checkDeprecations } from './deprecation.ts';
import { checkDescriptionBudget } from './description-budget.ts';
import type { DevDependencies } from './dev-dependencies.ts';
import type { Problem } from './problem.ts';
import { checkGroups, type Groups } from './groups.ts';
import { checkReadmeTable } from './readme-table.ts';
import type { SchemaName, SchemaValidator } from './schemas.ts';
import { checkSkill, type CheckedSkill } from './skill-checks.ts';
import { checkUpdatedDates } from './updated-dates.ts';

export interface ValidationResult {
  skills: CheckedSkill[];
  groups: Groups | undefined;
  problems: Problem[];
}

function bundleCodes(root: string): string[] {
  const repos = join(root, 'skills/repos');
  if (!existsSync(repos)) return [];
  return readdirSync(repos, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && BUNDLE_CODE.test(entry.name))
    .map((entry) => entry.name)
    .sort();
}

export function validateRepository(
  root: string,
  deps: Pick<DevDependencies, 'yaml'>,
  validators: Record<SchemaName, SchemaValidator>,
  env: NodeJS.ProcessEnv = process.env,
): ValidationResult {
  const found = findSkills(root);
  const skills = found.skills.map((location) =>
    checkSkill(root, location, deps, validators.frontmatter),
  );
  const shared = skills.filter((s) => s.location.bundle === undefined).map((s) => s.location.name);
  const groups = checkGroups(root, shared, validators.groups);
  return {
    skills,
    groups: groups.groups,
    problems: [
      ...found.problems,
      ...skills.flatMap((skill) => skill.problems),
      ...groups.problems,
      ...checkDeprecations(skills),
      ...checkDescriptionBudget(skills),
      ...checkUpdatedDates(root, skills, deps, env),
      ...checkCodeowners(root, bundleCodes(root)),
      ...checkReadmeTable(root, skills, groups.groups),
    ],
  };
}
