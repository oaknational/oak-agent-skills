import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Problem } from './problem.ts';
import type { SchemaValidator } from './schemas.ts';

export const GROUPS_PATH = 'skills/shared/groups.json';

export interface Groups {
  version: 1;
  groups: Record<string, { description: string; skills: string[] }>;
}

// sharedSkills are the names of the skills in skills/shared/.
export function checkGroups(
  root: string,
  sharedSkills: readonly string[],
  validateGroups: SchemaValidator,
): { groups: Groups | undefined; problems: Problem[] } {
  const file = join(root, GROUPS_PATH);
  if (!existsSync(file)) {
    return {
      groups: undefined,
      problems:
        sharedSkills.length === 0
          ? []
          : [
              {
                file: GROUPS_PATH,
                message: "is missing, so the shared skills can't belong to a group",
              },
            ],
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    return {
      groups: undefined,
      problems: [{ file: GROUPS_PATH, message: `isn't valid JSON: ${(error as Error).message}` }],
    };
  }
  const schemaProblems = validateGroups(parsed);
  if (schemaProblems.length > 0) {
    return {
      groups: undefined,
      problems: schemaProblems.map((p) => ({
        file: GROUPS_PATH,
        message: `${p.path} ${p.message}`,
      })),
    };
  }

  const groups = parsed as Groups;
  const problems: Problem[] = [];
  const shared = new Set(sharedSkills);
  const inAGroup = new Set<string>();
  for (const [group, { skills }] of Object.entries(groups.groups)) {
    for (const skill of skills) {
      inAGroup.add(skill);
      if (!shared.has(skill)) {
        problems.push({
          file: GROUPS_PATH,
          message: `group "${group}" lists ${skill}, which isn't a shared skill in skills/shared/`,
        });
      }
    }
  }
  for (const skill of sharedSkills.filter((name) => !inAGroup.has(name))) {
    problems.push({
      file: GROUPS_PATH,
      message: `doesn't list ${skill} in any group, so no repository could receive it`,
    });
  }
  return { groups, problems };
}
