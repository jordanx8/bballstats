# Spec Delta

## ADDED Requirements

### Requirement: Player names show the all-time seen count
The box score player tables SHALL show, after each player's name, the number of attended games the player has played in, for any team, in parentheses and a lighter color. The count SHALL be all-time, not limited to games up to the one shown. A game the player did not play in SHALL NOT count.

#### Scenario: Seen many times
- **WHEN** the user opens a box score that includes Larry Nance Jr., who has 16 games all-time
- **THEN** their name is followed by "(16)"

#### Scenario: First and only time
- **WHEN** a player in the box score has played in only that attended game
- **THEN** their name is followed by "(1)"

#### Scenario: Older box score
- **WHEN** the user opens the earliest game a player appeared in, and the player has appeared in later games too
- **THEN** the count includes the later games

#### Scenario: Did not play, seen before
- **WHEN** a player listed under "Did Not Play" has played in other attended games
- **THEN** their name is followed by that count

#### Scenario: Never seen playing
- **WHEN** a player listed under "Did Not Play" has played in no attended game
- **THEN** no count is shown
