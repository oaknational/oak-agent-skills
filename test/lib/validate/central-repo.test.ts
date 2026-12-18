import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { findCentralRoot, findSkills } from '../../../src/lib/validate/central-repo.ts';
import { createTempRepo, type TempRepo } from '../../helpers/temp-repo.ts';
import { makeTempDir, removeTree, writeTree } from '../../helpers/tree.ts';

const cleanups: (() => void)[] = [];
afterEach(() => {
  for (const cleanup of cleanups.splice(0)) cleanup();
});

function repo(fixture: Parameters<typeof createTempRepo>[0]): TempRepo {
  const created = createTempRepo(fixture);
  cleanups.push(created.cleanup);
  return created;
}

function tempDir(): string {
  const dir = makeTempDir('central');
  cleanups.push(() => {
    removeTree(dir);
  });
  return dir;
}

describe('findCentralRoot', () => {
  it('finds the root from the root and from a subfolder', () => {
    const central = repo('central-repo');
    expect(findCentralRoot(central.root)).toBe(central.root);
    expect(findCentralRoot(join(central.root, 'skills/shared'))).toBe(central.root);
  });

  it.each(['single-package', 'workspace'] as const)(
    'refuses another repository (%s)',
    (fixture) => {
      expect(() => findCentralRoot(repo(fixture).root)).toThrow(
        'oak-skills validate only runs in the oak-agent-skills repository.',
      );
    },
  );

  it('refuses a repository with no package.json', () => {
    const other = repo('single-package');
    removeTree(join(other.root, 'package.json'));
    expect(() => findCentralRoot(other.root)).toThrow(
      'only runs in the oak-agent-skills repository',
    );
  });

  it('refuses a folder outside git', () => {
    expect(() => findCentralRoot(tempDir())).toThrow(
      'only runs in the oak-agent-skills repository',
    );
  });
});

describe('findSkills', () => {
  it('finds nothing when there is no skills folder', () => {
    expect(findSkills(tempDir())).toEqual({ skills: [], problems: [] });
  });

  it('finds shared and bundle skills, sorted', () => {
    const root = tempDir();
    writeTree(root, {
      'skills/shared/groups.json': '{}',
      'skills/shared/oak-b/SKILL.md': '',
      'skills/shared/oak-a/SKILL.md': '',
      'skills/repos/owa/owa-x/SKILL.md': '',
      'skills/repos/oc/oc-y/SKILL.md': '',
    });
    expect(findSkills(root)).toEqual({
      problems: [],
      skills: [
        { name: 'oak-a', bundle: undefined, path: 'skills/shared/oak-a' },
        { name: 'oak-b', bundle: undefined, path: 'skills/shared/oak-b' },
        { name: 'oc-y', bundle: 'oc', path: 'skills/repos/oc/oc-y' },
        { name: 'owa-x', bundle: 'owa', path: 'skills/repos/owa/owa-x' },
      ],
    });
  });

  it('copes with only bundle skills', () => {
    const root = tempDir();
    writeTree(root, { 'skills/repos/ora/ora-x/SKILL.md': '' });
    expect(findSkills(root)).toEqual({
      problems: [],
      skills: [{ name: 'ora-x', bundle: 'ora', path: 'skills/repos/ora/ora-x' }],
    });
  });

  it('reports unexpected entries, stray files and invalid repository codes', () => {
    const root = tempDir();
    writeTree(root, {
      'skills/groups.json': '',
      'skills/shared/notes.md': '',
      'skills/repos/owa/stray.md': '',
      'skills/repos/abcde/x-a/SKILL.md': '',
      'skills/repos/O1/o1-a/SKILL.md': '',
    });
    mkdirSync(join(root, 'skills/extra'));
    writeFileSync(join(root, 'skills/repos/notes.txt'), '');
    expect(findSkills(root).problems).toEqual([
      {
        file: 'skills/extra',
        message: "isn't expected here. skills/ holds only shared/, repos/ and README.md.",
      },
      {
        file: 'skills/groups.json',
        message: "isn't expected here. skills/ holds only shared/, repos/ and README.md.",
      },
      { file: 'skills/shared/notes.md', message: 'should be a skill folder' },
      { file: 'skills/repos/notes.txt', message: 'should be a skill folder' },
      {
        file: 'skills/repos/O1',
        message: 'is not a valid repository code. Codes are two to four lowercase letters.',
      },
      {
        file: 'skills/repos/abcde',
        message: 'is not a valid repository code. Codes are two to four lowercase letters.',
      },
      { file: 'skills/repos/owa/stray.md', message: 'should be a skill folder' },
    ]);
  });

  it('allows a README in skills/ and skills/repos/', () => {
    const root = tempDir();
    writeTree(root, {
      'skills/README.md': '',
      'skills/repos/README.md': '',
      'skills/repos/owa/owa-x/SKILL.md': '',
    });
    expect(findSkills(root)).toEqual({
      problems: [],
      skills: [{ name: 'owa-x', bundle: 'owa', path: 'skills/repos/owa/owa-x' }],
    });
  });

  it("reserves oak, the shared skills' prefix, so it is not a repository code", () => {
    const root = tempDir();
    writeTree(root, {
      'skills/shared/oak-x/SKILL.md': '',
      'skills/repos/oak/oak-x/SKILL.md': '',
    });
    expect(findSkills(root)).toEqual({
      problems: [
        {
          file: 'skills/repos/oak',
          message:
            'is not a valid repository code. "oak" is reserved: a bundle\'s skills start with its code, so they could share a name with a shared skill.',
        },
      ],
      skills: [{ name: 'oak-x', bundle: undefined, path: 'skills/shared/oak-x' }],
    });
  });
});
