import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { checkGroups } from '../../../src/lib/validate/groups.ts';
import { loadDevDependencies } from '../../../src/lib/validate/dev-dependencies.ts';
import { compileSchemas, type SchemaValidator } from '../../../src/lib/validate/schemas.ts';
import { makeTempDir, removeTree, writeTree } from '../../helpers/tree.ts';

let validateGroups: SchemaValidator;
let root: string;
beforeAll(async () => {
  validateGroups = compileSchemas(await loadDevDependencies()).groups;
});
beforeEach(() => {
  root = makeTempDir('groups');
});
afterEach(() => {
  removeTree(root);
});

function withGroups(groups: object | string) {
  writeTree(root, {
    'skills/shared/groups.json': typeof groups === 'string' ? groups : JSON.stringify(groups),
  });
}

const base = (skills: string[]) => ({
  version: 1,
  groups: { base: { description: 'Every repository', skills } },
});

describe('checkGroups', () => {
  it('passes when every shared skill is in a group and every listed skill exists', () => {
    withGroups({
      version: 1,
      groups: {
        base: { description: 'Every repository', skills: ['oak-a'] },
        frontend: { description: 'Interfaces', skills: ['oak-a', 'oak-b'] },
      },
    });
    const result = checkGroups(root, ['oak-a', 'oak-b'], validateGroups);
    expect(result.problems).toEqual([]);
    expect(Object.keys(result.groups?.groups ?? {})).toEqual(['base', 'frontend']);
  });

  it('fails a group that lists a skill that does not exist, such as a typo', () => {
    withGroups(base(['oak-a', 'oak-code-revue']));
    expect(checkGroups(root, ['oak-a'], validateGroups).problems).toEqual([
      {
        file: 'skills/shared/groups.json',
        message: 'group "base" lists oak-code-revue, which isn\'t a shared skill in skills/shared/',
      },
    ]);
  });

  it('fails a shared skill that belongs to no group', () => {
    withGroups(base(['oak-a']));
    expect(checkGroups(root, ['oak-a', 'oak-b'], validateGroups).problems).toEqual([
      {
        file: 'skills/shared/groups.json',
        message: "doesn't list oak-b in any group, so no repository could receive it",
      },
    ]);
  });

  it('allows no groups.json while there are no shared skills', () => {
    expect(checkGroups(root, [], validateGroups)).toEqual({
      groups: undefined,
      problems: [],
    });
  });

  it('fails a missing groups.json once there are shared skills', () => {
    expect(checkGroups(root, ['oak-a'], validateGroups).problems).toEqual([
      {
        file: 'skills/shared/groups.json',
        message: "is missing, so the shared skills can't belong to a group",
      },
    ]);
  });

  it('fails invalid JSON', () => {
    withGroups('{ "version": 1,');
    const [problem] = checkGroups(root, [], validateGroups).problems;
    expect(problem?.message).toMatch(/^isn't valid JSON: /);
  });

  it('fails a file that breaks the schema', () => {
    withGroups({ version: 1, groups: { base: { skills: ['oak-a'] } } });
    expect(checkGroups(root, ['oak-a'], validateGroups)).toEqual({
      groups: undefined,
      problems: [
        {
          file: 'skills/shared/groups.json',
          message: "/groups/base must have required property 'description'",
        },
      ],
    });
  });
});
