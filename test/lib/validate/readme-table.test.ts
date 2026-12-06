import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { Groups } from '../../../src/lib/validate/groups.ts';
import {
  checkReadmeTable,
  renderSkillsTable,
  replaceSkillsTable,
  TABLE_END,
  TABLE_START,
} from '../../../src/lib/validate/readme-table.ts';
import type { CheckedSkill } from '../../../src/lib/validate/skill-checks.ts';
import { makeTempDir, removeTree, writeTree } from '../../helpers/tree.ts';

function skill(name: string, description: string, bundle?: string): CheckedSkill {
  return {
    location: {
      name,
      bundle,
      path: bundle === undefined ? `skills/shared/${name}` : `skills/repos/${bundle}/${name}`,
    },
    frontmatter: {
      name,
      description,
      license: 'MIT',
      metadata: { owner: '@oaknational/skills-maintainers', updated: '2025-06-01' },
    },
    problems: [],
  };
}

const groups: Groups = {
  version: 1,
  groups: {
    base: { description: 'Everywhere', skills: ['oak-review'] },
    frontend: { description: 'Interfaces', skills: ['oak-a11y', 'oak-review'] },
  },
};

describe('renderSkillsTable', () => {
  it('lists shared skills with their groups, then each repository specific bundle', () => {
    const table = renderSkillsTable(
      [
        skill('owa-routing', 'Routes.', 'owa'),
        skill('oak-review', 'Reviews | checks\nthings.'),
        skill('oak-a11y', 'Accessibility.'),
        skill('oak-orphan', 'In no group.'),
        skill('oc-tokens', 'Tokens.', 'oc'),
        { ...skill('oak-broken', 'x'), frontmatter: undefined },
      ],
      groups,
    );
    expect(table).toBe(
      [
        '## Shared skills',
        '',
        '| Skill | Description | Groups |',
        '| --- | --- | --- |',
        '| [`oak-a11y`](shared/oak-a11y/SKILL.md) | Accessibility. | `frontend` |',
        '| [`oak-orphan`](shared/oak-orphan/SKILL.md) | In no group. |  |',
        '| [`oak-review`](shared/oak-review/SKILL.md) | Reviews \\| checks things. | `base`, `frontend` |',
        '',
        '## Repository specific bundles',
        '',
        '### `oc`',
        '',
        '| Skill | Description |',
        '| --- | --- |',
        '| [`oc-tokens`](repos/oc/oc-tokens/SKILL.md) | Tokens. |',
        '',
        '### `owa`',
        '',
        '| Skill | Description |',
        '| --- | --- |',
        '| [`owa-routing`](repos/owa/owa-routing/SKILL.md) | Routes. |',
      ].join('\n'),
    );
  });

  it('says when a section is empty, and copes with no groups.json', () => {
    expect(renderSkillsTable([], undefined)).toBe(
      [
        '## Shared skills',
        '',
        'No shared skills have been published yet.',
        '',
        '## Repository specific bundles',
        '',
        'No repository has a repository specific bundle yet.',
      ].join('\n'),
    );
    expect(renderSkillsTable([skill('oak-a', 'A.')], undefined)).toContain(
      '| [`oak-a`](shared/oak-a/SKILL.md) | A. |  |',
    );
  });
});

describe('replaceSkillsTable', () => {
  it('replaces whatever is between the markers', () => {
    expect(replaceSkillsTable(`# Title\n${TABLE_START}\nold\n${TABLE_END}\nAfter\n`, 'new')).toBe(
      `# Title\n${TABLE_START}\nnew\n${TABLE_END}\nAfter\n`,
    );
  });

  it.each([
    ['no markers', '# Title\n'],
    ['only a start marker', `${TABLE_START}\n`],
    ['markers in the wrong order', `${TABLE_END}\n${TABLE_START}\n`],
  ])('returns undefined with %s', (_label, readme) => {
    expect(replaceSkillsTable(readme, 'new')).toBeUndefined();
  });
});

describe('checkReadmeTable', () => {
  let root: string;
  beforeEach(() => {
    root = makeTempDir('readme');
  });
  afterEach(() => {
    removeTree(root);
  });

  const skills = [skill('oak-review', 'Reviews.')];

  it('passes an up-to-date table', () => {
    writeTree(root, {
      'skills/README.md': `# Title\n\n${TABLE_START}\n${renderSkillsTable(skills, groups)}\n${TABLE_END}\n`,
    });
    expect(checkReadmeTable(root, skills, groups)).toEqual([]);
  });

  it('fails when a skill was added without regenerating the table', () => {
    writeTree(root, {
      'skills/README.md': `# Title\n\n${TABLE_START}\n${renderSkillsTable(skills, groups)}\n${TABLE_END}\n`,
    });
    expect(checkReadmeTable(root, [...skills, skill('oak-new', 'New.')], groups)).toEqual([
      {
        file: 'skills/README.md',
        message: 'has an out-of-date skills table. Run pnpm readme:skills.',
      },
    ]);
  });

  it('fails without the markers', () => {
    writeTree(root, { 'skills/README.md': '# Title\n' });
    expect(checkReadmeTable(root, skills, groups)[0]?.message).toMatch(/^has no skills table/);
  });

  it('fails without the skills index', () => {
    expect(checkReadmeTable(root, skills, groups)).toEqual([
      { file: 'skills/README.md', message: 'is missing' },
    ]);
  });

  it('round-trips: replacing the table makes the check pass', () => {
    writeTree(root, { 'skills/README.md': `# Title\n\n${TABLE_START}\nstale\n${TABLE_END}\n` });
    const file = join(root, 'skills/README.md');
    writeFileSync(
      file,
      replaceSkillsTable(readFileSync(file, 'utf8'), renderSkillsTable(skills, groups)) ?? '',
    );
    expect(checkReadmeTable(root, skills, groups)).toEqual([]);
  });
});
