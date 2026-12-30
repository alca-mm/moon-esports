import type { Team } from '../types/team';

/** Problems in the team data as readable messages, empty when everything is fine. Used by the unit tests. */
export function validateTeam(team: Team): string[] {
  const issues: string[] = [];

  for (const field of ['name', 'tier', 'tagline', 'description', 'founded', 'primeLeagueUrl'] as const) {
    if (!team[field]?.trim()) issues.push(`Team field "${field}" is empty.`);
  }
  if (team.players.length === 0) issues.push('The team has no players.');

  const ids = new Set<string>();
  for (const { id, role, staffRole, splashPosition } of team.players) {
    if (ids.has(id)) issues.push(`Player id "${id}" is used twice.`);
    ids.add(id);
    if (!role === !staffRole) issues.push(`"${id}" needs either a role or a staffRole.`);
    // Splash.tsx calculates with these numbers; keywords like "center" would lose the face.
    if (splashPosition && !/^[\d.]+% [\d.]+%$/.test(splashPosition)) {
      issues.push(`splashPosition of "${id}" must be two percentages.`);
    }
  }
  return issues;
}
