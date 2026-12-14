# Proposal

## Why

The overview page highlights the best single-game performances witnessed, but a season's page only shows its best scoring night. You can't see a season's top rebounding, assist or other games.

## What Changes

- Each season's page gets a "Top Performances Witnessed" section like the overview's, limited to that season's games: the same stat tabs, the top 6, each card opening its box score.
- It sits below the three highlight cards and above the Teams Seen and Most Seen Players tables, at full width.
- The overview page looks and behaves as before. The "Best Scoring Night" card stays.
- The "Season by Season" list is unchanged.

## Capabilities

### New Capabilities
- `season-page`: what a single season's page shows about the games attended that season.

### Modified Capabilities

None.

## Impact

- The section moves out of `src/components/Dashboard.tsx` into a shared component, used there and in `src/components/Seasons.tsx`.
- No changes to stored data or dependencies.
