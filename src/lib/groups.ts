import type { Catalogue } from './catalogue.ts';
import { OakSkillsError } from './errors.ts';
import { ExitCode } from './exit-codes.ts';

// The oakSkills settings in a consuming repository's root package.json.
export interface OakSkillsConfig {
  groups: string[];
  repo: string | undefined;
  include: string[];
  exclude: string[];
}

export interface ResolvedSkill {
  name: string;
  // The skill's folder inside the package, which is also its path in the central repository.
  source: string;
}

export interface Resolution {
  skills: ResolvedSkill[];
  warnings: string[];
}

function configError(problems: string[]): OakSkillsError {
  return new OakSkillsError(
    problems.length === 1
      ? `oakSkills in package.json: ${problems[0] ?? ''}`
      : `oakSkills in package.json has ${String(problems.length)} problems:\n${problems.map((p) => `- ${p}`).join('\n')}`,
    { exitCode: ExitCode.Configuration },
  );
}

const SHARED_SETTINGS = ['groups', 'include', 'exclude'];

function stringList(value: unknown, field: string, problems: string[]): string[] {
  if (value === undefined) return [];
  if (Array.isArray(value) && value.every((item) => typeof item === 'string')) return value;
  problems.push(`${field} must be a list of names`);
  return [];
}

export function readOakSkillsConfig(packageJson: Record<string, unknown>): OakSkillsConfig {
  const raw = packageJson.oakSkills;
  if (raw === undefined) {
    throw new OakSkillsError('package.json has no oakSkills settings.', {
      exitCode: ExitCode.Configuration,
      hint: 'Run "oak-skills init" to add them.',
    });
  }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    throw configError(['must be an object']);
  }
  const problems: string[] = [];
  const { shared, repo, ...rest } = raw as Record<string, unknown>;
  for (const key of Object.keys(rest)) problems.push(`"${key}" isn't a setting oak-skills knows`);
  if (repo !== undefined && repo !== null && typeof repo !== 'string') {
    problems.push('repo must be a repository code, such as "owa"');
  }
  let sharedSettings: Record<string, unknown> = {};
  if (typeof shared === 'object' && shared !== null && !Array.isArray(shared)) {
    sharedSettings = shared as Record<string, unknown>;
    for (const key of Object.keys(sharedSettings).filter((k) => !SHARED_SETTINGS.includes(k))) {
      problems.push(`"shared.${key}" isn't a setting oak-skills knows`);
    }
  } else if (shared !== undefined) {
    problems.push('shared must be an object');
  }
  const config: OakSkillsConfig = {
    groups: stringList(sharedSettings.groups, 'shared.groups', problems),
    repo: typeof repo === 'string' ? repo : undefined,
    include: stringList(sharedSettings.include, 'shared.include', problems),
    exclude: stringList(sharedSettings.exclude, 'shared.exclude', problems),
  };
  if (problems.length > 0) throw configError(problems);
  return config;
}

const quote = (names: Iterable<string>) => [...names].map((name) => `"${name}"`).join(', ');

// The skills a repository receives: its groups, plus include, minus exclude, plus its whole bundle.
export function resolveSkills(config: OakSkillsConfig, catalogue: Catalogue): Resolution {
  const problems: string[] = [];
  const warnings: string[] = [];
  const subscribed = new Set<string>();

  for (const group of config.groups) {
    const skills = catalogue.groups.get(group);
    if (skills === undefined) {
      problems.push(`unknown group "${group}". The groups are ${quote(catalogue.groups.keys())}.`);
    } else {
      for (const skill of skills) subscribed.add(skill);
    }
  }
  for (const skill of config.include) {
    if (!catalogue.shared.has(skill)) {
      problems.push(`shared.include lists "${skill}", which isn't a shared skill in this version`);
    } else if (config.exclude.includes(skill)) {
      problems.push(`"${skill}" is in both shared.include and shared.exclude`);
    }
  }
  for (const skill of config.exclude) {
    if (!catalogue.shared.has(skill)) {
      problems.push(`shared.exclude lists "${skill}", which isn't a shared skill in this version`);
    } else if (!subscribed.has(skill) && !config.include.includes(skill)) {
      warnings.push(
        `shared.exclude lists "${skill}", but none of your groups includes it, so it has no effect.`,
      );
    }
  }
  const bundleSkills = config.repo === undefined ? [] : catalogue.bundles.get(config.repo);
  if (bundleSkills === undefined) {
    const known = [...catalogue.bundles.keys()];
    problems.push(
      `no bundle for repo "${String(config.repo)}". ${known.length === 0 ? 'This version has no bundles.' : `The bundles are ${quote(known)}.`}`,
    );
  }
  if (problems.length > 0) throw configError(problems);

  for (const skill of config.include) subscribed.add(skill);
  for (const skill of config.exclude) subscribed.delete(skill);
  const skills: ResolvedSkill[] = [
    ...[...subscribed].map((name) => ({ name, source: `skills/shared/${name}` })),
    ...(bundleSkills ?? []).map((name) => ({
      name,
      source: `skills/repos/${String(config.repo)}/${name}`,
    })),
  ].sort((a, b) => (a.name < b.name ? -1 : 1));
  return { skills, warnings };
}
