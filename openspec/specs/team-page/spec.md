# team-page Specification

## Purpose

The single-team page: what you have seen of one team, including the players who appeared for it in the games you attended.

## Requirements

### Requirement: Players are ordered by games seen for the team
The team page SHALL order its players by the number of attended games they played in for that team, most first, breaking ties by total points scored for that team. A player's all-time total SHALL NOT affect the order.

#### Scenario: Higher all-time total does not move a player up
- **WHEN** one player has 15 games for the team and 16 all-time, and another has 16 games for the team and 16 all-time
- **THEN** the player with 16 games for the team is listed first

### Requirement: GP shows the all-time total when it is higher
The GP cell SHALL show the games the player played in for the team. When the player's all-time total is higher, it SHALL follow in parentheses in a lighter color; otherwise nothing follows. The other stat columns SHALL count only games for that team.

#### Scenario: Seen elsewhere too
- **WHEN** the user opens the New Orleans Pelicans page and Larry Nance Jr. has 15 games for the Pelicans and 16 all-time
- **THEN** their GP reads "15 (16)", with "(16)" in a lighter color

#### Scenario: Seen only with this team
- **WHEN** a player's all-time total equals their games for the team
- **THEN** GP shows one number with no parentheses
