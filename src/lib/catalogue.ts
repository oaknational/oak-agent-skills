import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { OakSkillsError } from './errors.ts';

// The installed package's own folder, two levels up from src/lib or dist/lib.
export const PACKAGE_DIR = fileURLToPath(new URL('../../', import.meta.url));

export interface Catalogue {
  // The package folder the skills were read from.
  dir: string;
  groups: Map<string, string[]>;
  shared: Set<string>;
  bundles: Map<string, string[]>;
}

function folders(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

// Reads the skills the package ships: skills/shared/groups.json, skills/shared/ and skills/repos/.
export function readCatalogue(dir: string = PACKAGE_DIR): Catalogue {
  const groupsFile = join(dir, 'skills/shared/groups.json');
  if (!existsSync(groupsFile)) {
    throw new OakSkillsError(
      `The installed package has no skills/shared/groups.json at ${groupsFile}.`,
      {
        hint: 'Reinstall @oaknational/oak-agent-skills.',
      },
    );
  }
  const parsed = JSON.parse(readFileSync(groupsFile, 'utf8')) as {
    groups?: Record<string, { skills?: string[] }>;
  };
  const groups = new Map(
    Object.entries(parsed.groups ?? {}).map(([name, group]) => [name, group.skills ?? []]),
  );
  const bundles = new Map(
    folders(join(dir, 'skills/repos')).map((code) => [
      code,
      folders(join(dir, 'skills/repos', code)),
    ]),
  );
  return { dir, groups, shared: new Set(folders(join(dir, 'skills/shared'))), bundles };
}
