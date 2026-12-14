# Tasks

## 1. All-time count

- [x] 1.1 Add one shared way to get each player's all-time total (reuse `computePlayerLeaderboard`'s `gamesSeen`, matching names ignoring case and surrounding spaces) and verify Larry Nance Jr. gives the same number as the Players leaderboard.

## 2. Team page

- [x] 2.1 In the "Players Seen" GP cell, add the lighter "(total)" only when higher, with the header tooltip "This team (all teams, if more)"; verify the Pelicans page shows "15 (16)" for Larry Nance Jr., a single number for Trey Murphy III, and an unchanged player order.

## 3. Box score page

- [x] 3.1 Pass all games to the box score view and show the lighter "(total)" after each name in the starter, bench and "Did Not Play" rows, with the tooltip "Games you've seen them play"; verify on a Pelicans box score, including an older game, and that a player with no games played shows no count.

## 4. Integration

- [x] 4.1 Run `npm run build` and check both pages at desktop and mobile widths.
