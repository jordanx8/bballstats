# Proposal

## Why

The team page counts only the games where a player appeared for that team, and box scores show no count at all. Neither says how often you have watched a player overall.

## What Changes

- Team page: the GP cell of "Players Seen" adds the all-time total in parentheses, in a lighter color, only when it is higher than the count for that team, e.g. `15 (16)`. Player order is unchanged.
- Box score page: each player's name is followed by their all-time total in a lighter color, e.g. `(25)`, including `(1)`.
- The all-time total counts every attended game the player actually played in, for any team and league. It is the same number on every page, including box scores of older games.

## Capabilities

### New Capabilities
- `team-page`: what the single-team page shows about the players seen for that team.

### Modified Capabilities
- `boxscore-view`: player tables show each player's all-time seen count.

## Impact

- `src/components/TeamDetail.tsx`, `src/services/details.ts`
- `src/components/GameBoxscoreView.tsx`, `src/App.tsx` (the box score page needs all games, not just its own)
- No changes to stored data, scraping or dependencies.
