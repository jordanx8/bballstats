import mediaData from '../../data/media.json';
import { normalizeName } from './mediaKeys';

interface MediaLookup {
  teams: Record<string, string>;
  players: Record<string, string>;
}

const media = mediaData as unknown as MediaLookup;

export function getTeamLogo(teamName: string): string | undefined {
  return media.teams[teamName];
}

const ESPN_CDN = 'https://a.espncdn.com';

/**
 * A player's headshot. ESPN originals are 600x436, which looks jagged when the
 * browser shrinks them to avatar size, so `height` asks ESPN to resize first.
 */
export function getPlayerHeadshot(playerName: string, height: number): string | undefined {
  const url = media.players[normalizeName(playerName)];
  if (!url?.startsWith(`${ESPN_CDN}/i/`)) return url;
  const width = Math.round((height * 600) / 436);
  return `${ESPN_CDN}/combiner/i?img=${url.slice(ESPN_CDN.length)}&w=${width}&h=${height}`;
}
