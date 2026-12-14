# Spec Delta

## Purpose

A single season's page: the recap of the games attended in that season, including its standout single-game performances.

## ADDED Requirements

### Requirement: Season page shows top performances
A season's page SHALL show a "Top Performances Witnessed" section with up to six of the highest single-game player performances from that season's attended games, ranked, below the highlight cards and above the team and player tables. Games from other seasons SHALL NOT count.

#### Scenario: Season with many games
- **WHEN** the user opens a season's page
- **THEN** the section lists that season's six highest point totals, highest first

#### Scenario: Season with one game
- **WHEN** the user opens a season with a single attended game
- **THEN** every listed performance comes from that game

#### Scenario: Opening a box score
- **WHEN** the user selects a performance
- **THEN** that game's box score page opens

### Requirement: Season performances can be ranked by any overview stat
The section SHALL offer the same stat choices as the overview page's section, starting on Points, and SHALL re-rank the season's performances by the chosen stat.

#### Scenario: Switching stat
- **WHEN** the user chooses Rebounds
- **THEN** the section lists that season's highest single-game rebound totals

#### Scenario: Nothing recorded
- **WHEN** no player in the season recorded the chosen stat
- **THEN** the section says none has been recorded
