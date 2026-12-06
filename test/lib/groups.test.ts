import { describe, expect, it } from 'vitest';
import { readCatalogue } from '../../src/lib/catalogue.ts';
import { ExitCode } from '../../src/lib/exit-codes.ts';
import { readOakSkillsConfig, resolveSkills, type OakSkillsConfig } from '../../src/lib/groups.ts';
import { packageFixture } from '../helpers/paths.ts';

const catalogue = readCatalogue(packageFixture);

function config(overrides: Partial<OakSkillsConfig> = {}): OakSkillsConfig {
  return { groups: ['base'], repo: undefined, include: [], exclude: [], ...overrides };
}

const names = (c: OakSkillsConfig) => resolveSkills(c, catalogue).skills.map((s) => s.name);

describe('readOakSkillsConfig', () => {
  it('reads the settings and fills in what is missing', () => {
    expect(readOakSkillsConfig({ oakSkills: { shared: { groups: ['base'] } } })).toEqual(config());
    expect(
      readOakSkillsConfig({
        oakSkills: {
          shared: {
            groups: ['base', 'frontend'],
            include: ['oak-gamma'],
            exclude: ['oak-beta'],
          },
          repo: 'owa',
        },
      }),
    ).toEqual({
      groups: ['base', 'frontend'],
      repo: 'owa',
      include: ['oak-gamma'],
      exclude: ['oak-beta'],
    });
  });

  it('reads a repo with no shared settings as no shared skills', () => {
    expect(readOakSkillsConfig({ oakSkills: { repo: 'owa' } })).toEqual(
      config({ groups: [], repo: 'owa' }),
    );
  });

  it('treats a null repo as no repo', () => {
    expect(
      readOakSkillsConfig({ oakSkills: { shared: { groups: [] }, repo: null } }).repo,
    ).toBeUndefined();
  });

  it('explains how to add the settings when they are missing', () => {
    expect(() => readOakSkillsConfig({ name: 'x' })).toThrow(
      expect.objectContaining({
        message: 'package.json has no oakSkills settings.',
        hint: 'Run "oak-skills init" to add them.',
        exitCode: ExitCode.Configuration,
      }),
    );
  });

  it.each([
    ['not an object', ['base'], 'oakSkills in package.json: must be an object'],
    [
      'a groups value that is not a list',
      { shared: { groups: 'base' } },
      'shared.groups must be a list of names',
    ],
    [
      'a list with a number in it',
      { shared: { groups: ['base', 1] } },
      'shared.groups must be a list of names',
    ],
    ['a shared value that is not an object', { shared: ['base'] }, 'shared must be an object'],
    [
      'a repo that is not a string',
      { shared: { groups: [] }, repo: 3 },
      'repo must be a repository code',
    ],
    [
      'an unknown setting',
      { shared: { groups: [] }, group: ['base'] },
      '"group" isn\'t a setting oak-skills knows',
    ],
    [
      'an unknown shared setting',
      { shared: { groups: [], group: ['base'] } },
      '"shared.group" isn\'t a setting oak-skills knows',
    ],
  ])('rejects %s', (_label, oakSkills, message) => {
    expect(() => readOakSkillsConfig({ oakSkills })).toThrow(message);
  });

  it('lists every problem at once', () => {
    expect(() =>
      readOakSkillsConfig({ oakSkills: { shared: { groups: 'base', include: 'x' } } }),
    ).toThrow(
      'oakSkills in package.json has 2 problems:\n- shared.groups must be a list of names\n- shared.include must be a list of names',
    );
  });
});

describe('resolveSkills', () => {
  it('gives the union of the subscribed groups', () => {
    expect(names(config({ groups: ['base', 'frontend'] }))).toEqual([
      'oak-alpha',
      'oak-beta',
      'oak-gamma',
    ]);
  });

  it('adds included shared skills', () => {
    expect(names(config({ include: ['oak-gamma'] }))).toEqual([
      'oak-alpha',
      'oak-beta',
      'oak-gamma',
    ]);
  });

  it('removes excluded skills', () => {
    expect(names(config({ exclude: ['oak-beta'] }))).toEqual(['oak-alpha']);
  });

  it('adds the whole bundle, with each skill source', () => {
    expect(resolveSkills(config({ repo: 'owa', exclude: ['oak-beta'] }), catalogue).skills).toEqual(
      [
        { name: 'oak-alpha', source: 'skills/shared/oak-alpha' },
        { name: 'owa-routing', source: 'skills/repos/owa/owa-routing' },
      ],
    );
  });

  it('allows no groups, giving only the bundle', () => {
    expect(names(config({ groups: [], repo: 'oc' }))).toEqual(['oc-tokens']);
  });

  it('warns when excluding a known skill that is not subscribed', () => {
    expect(resolveSkills(config({ exclude: ['oak-gamma'] }), catalogue)).toEqual({
      skills: [
        { name: 'oak-alpha', source: 'skills/shared/oak-alpha' },
        { name: 'oak-beta', source: 'skills/shared/oak-beta' },
      ],
      warnings: [
        'shared.exclude lists "oak-gamma", but none of your groups includes it, so it has no effect.',
      ],
    });
  });

  it.each([
    [
      'an unknown group',
      config({ groups: ['bse'] }),
      'unknown group "bse". The groups are "base", "frontend".',
    ],
    [
      'an unknown included skill',
      config({ include: ['oak-delta'] }),
      'shared.include lists "oak-delta", which isn\'t a shared skill',
    ],
    [
      'an included bundle skill',
      config({ include: ['owa-routing'] }),
      'shared.include lists "owa-routing", which isn\'t a shared skill',
    ],
    [
      'an unknown excluded skill',
      config({ exclude: ['oak-delta'] }),
      'shared.exclude lists "oak-delta", which isn\'t a shared skill',
    ],
    [
      'a skill both included and excluded',
      config({ include: ['oak-gamma'], exclude: ['oak-gamma'] }),
      '"oak-gamma" is in both shared.include and shared.exclude',
    ],
    [
      'a repo with no bundle',
      config({ repo: 'xyz' }),
      'no bundle for repo "xyz". The bundles are "oc", "owa".',
    ],
  ])('fails with the configuration exit code on %s', (_label, c, message) => {
    expect(() => resolveSkills(c, catalogue)).toThrow(message);
    expect(() => resolveSkills(c, catalogue)).toThrow(
      expect.objectContaining({ exitCode: ExitCode.Configuration }),
    );
  });

  it('says when the package has no bundles', () => {
    const noBundles = { ...catalogue, bundles: new Map<string, string[]>() };
    expect(() => resolveSkills(config({ repo: 'owa' }), noBundles)).toThrow(
      'no bundle for repo "owa". This version has no bundles.',
    );
  });

  it('reports every problem at once', () => {
    expect(() => resolveSkills(config({ groups: ['nope'], repo: 'xyz' }), catalogue)).toThrow(
      /has 2 problems:\n- unknown group "nope".*\n- no bundle for repo "xyz"/,
    );
  });
});
