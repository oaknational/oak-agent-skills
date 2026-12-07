import { existsSync, readFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import type { Problem } from './problem.ts';
import type { Groups } from './groups.ts';
import type { CheckedSkill } from './skill-checks.ts';

export const SKILLS_INDEX_PATH = 'skills/README.md';
export const TABLE_START = '<!-- skills-table:start -->';
export const TABLE_END = '<!-- skills-table:end -->';
export const REGENERATE = 'pnpm readme:skills';

function cell(text: string): string {
  return text.replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim();
}

export function renderSkillsTable(
  skills: readonly CheckedSkill[],
  groups: Groups | undefined,
): string {
  const published = skills
    .filter((skill) => skill.frontmatter !== undefined)
    .sort((a, b) => (a.location.name < b.location.name ? -1 : 1));
  const link = (path: string) =>
    posix.relative(posix.dirname(SKILLS_INDEX_PATH), `${path}/SKILL.md`);
  const name = (skill: CheckedSkill) =>
    `[\`${skill.location.name}\`](${link(skill.location.path)})`;
  const description = (skill: CheckedSkill) => cell(skill.frontmatter?.description ?? '');

  const shared = published.filter((skill) => skill.location.bundle === undefined);
  const sharedRows = shared.map((skill) => {
    const inGroups = Object.entries(groups?.groups ?? {})
      .filter(([, group]) => group.skills.includes(skill.location.name))
      .map(([group]) => `\`${group}\``)
      .join(', ');
    return `| ${name(skill)} | ${description(skill)} | ${inGroups} |`;
  });

  const codes = [...new Set(published.flatMap((skill) => skill.location.bundle ?? []))].sort();
  const bundles = codes.flatMap((code) => [
    '',
    `### \`${code}\``,
    '',
    '| Skill | Description |',
    '| --- | --- |',
    ...published
      .filter((skill) => skill.location.bundle === code)
      .map((skill) => `| ${name(skill)} | ${description(skill)} |`),
  ]);

  return [
    '## Shared skills',
    '',
    ...(sharedRows.length === 0
      ? ['No shared skills have been published yet.']
      : ['| Skill | Description | Groups |', '| --- | --- | --- |', ...sharedRows]),
    '',
    '## Repository specific bundles',
    ...(bundles.length === 0
      ? ['', 'No repository has a repository specific bundle yet.']
      : bundles),
  ].join('\n');
}

export function checkReadmeTable(
  root: string,
  skills: readonly CheckedSkill[],
  groups: Groups | undefined,
): Problem[] {
  const file = join(root, SKILLS_INDEX_PATH);
  if (!existsSync(file)) return [{ file: SKILLS_INDEX_PATH, message: 'is missing' }];
  const text = readFileSync(file, 'utf8');
  const start = text.indexOf(TABLE_START);
  const end = text.indexOf(TABLE_END);
  if (start === -1 || end === -1 || end < start) {
    return [
      {
        file: SKILLS_INDEX_PATH,
        message: `has no skills table. Add the ${TABLE_START} and ${TABLE_END} markers, then run ${REGENERATE}.`,
      },
    ];
  }
  const current = text.slice(start + TABLE_START.length, end).trim();
  if (current !== renderSkillsTable(skills, groups)) {
    return [
      { file: SKILLS_INDEX_PATH, message: `has an out-of-date skills table. Run ${REGENERATE}.` },
    ];
  }
  return [];
}

// Returns the README with the table between the markers replaced, or undefined if the markers are missing.
export function replaceSkillsTable(readme: string, table: string): string | undefined {
  const start = readme.indexOf(TABLE_START);
  const end = readme.indexOf(TABLE_END);
  if (start === -1 || end === -1 || end < start) return undefined;
  return `${readme.slice(0, start + TABLE_START.length)}\n${table}\n${readme.slice(end)}`;
}
