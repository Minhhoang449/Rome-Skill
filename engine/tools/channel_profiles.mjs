// Channel profiles for the six locked YouTube channels. No voice field: the user picks voices separately.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const CHANNELS_PATH = path.resolve(HERE, '..', 'channels.json');

export function loadChannels() {
  return JSON.parse(fs.readFileSync(CHANNELS_PATH, 'utf8').replace(/^\uFEFF/, ''));
}

function norm(s) {
  return String(s || '').trim().toLowerCase().replace(/^@/, '').replace(/[^a-z0-9]+/g, '');
}

export function resolveChannelProfile(nameOrSlug) {
  if (!nameOrSlug) return null;
  const channels = loadChannels();
  const key = norm(nameOrSlug);
  for (const [slug, profile] of Object.entries(channels)) {
    if (norm(slug) === key || norm(profile.name) === key || norm(profile.handle) === key) {
      return { slug, ...profile };
    }
  }
  return null;
}

export function listChannelProfiles() {
  return Object.entries(loadChannels()).map(([slug, profile]) => ({ slug, ...profile }));
}

export function channelScopeIssues(profile, { era = null, structure = null } = {}) {
  const issues = [];
  if (!profile) return issues;
  if (era && Array.isArray(profile.eras) && !profile.eras.includes(era)) {
    issues.push({
      severity: 'WARN',
      code: 'CHANNEL_ERA_OUT_OF_SCOPE',
      detail: `Era "${era}" is outside ${profile.name}'s scope (${profile.eras.join(', ')}).`,
    });
  }
  if (structure && Array.isArray(profile.structures) && !profile.structures.includes(structure)) {
    issues.push({
      severity: 'WARN',
      code: 'CHANNEL_STRUCTURE_NOT_ALLOWED',
      detail: `Structure "${structure}" is not one of ${profile.name}'s allowed structures (${profile.structures.join(', ')}).`,
    });
  }
  return issues;
}
