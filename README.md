# Private Club Padel Box League & Americano Tools

Free, zero-dependency, open-source tools and guides for running fair padel **Americano sessions** and **box leagues** at private members' clubs — no spreadsheets or sign-ups required.

## Free Open-Source Tools

| Tool | What it does |
| --- | --- |
| [Americano Generator](tools/americano-generator.html) | Browser-based fixture & live leaderboard tool for 4, 8, 12, or 16 players (auto-balanced scoring, print, copy) |
| [Box League Generator](tools/box-league-generator.html) | Browser-based round-robin fixture generator with live 3/1/0 standings table and CSV export |
| [CLI Fixture Generator](tools/cli/padel-fixtures.mjs) | Zero-dependency Node.js script: `node tools/cli/padel-fixtures.mjs americano 8` or `league 5` |

## Guides

- [Americano rotation cheat-sheet](americano-rotation-guide.md) — ready-to-use pairings for 4 and 8 players with fixed-points scoring.

## Division Structure

| Division size | Matches per pair | Recommended season | Promotion / relegation |
| --- | --- | --- | --- |
| 4 pairs | 3 | 5–6 weeks | Top 1 up, bottom 1 down |
| 5 pairs | 4 | 6–7 weeks | Top 1–2 up, bottom 1–2 down |
| 6 pairs | 5 | 8 weeks | Top 2 up, bottom 2 down |

## Scoring Rules (Simple & Fair)

- **Win:** 3 points
- **Draw** (including unfinished matches when court time ends): 1 point
- **Loss:** 0 points
- **Tiebreakers:** Head-to-head → sets difference → games difference

## Scheduling Tip (from UK Private Club Data)

Based on 30 days of anonymised UK club activity (2,290 games logged across private clubs):
- **Busiest days:** Friday (457 games), Saturday (404), Thursday (336)
- **Quietest midweek days:** Tuesday (296), Wednesday (299)

Encouraging pairs to book overflow league fixtures on Tuesday or Wednesday dramatically improves season completion rates.

## Looking for a hosted app instead of building your own?

If you are trying to replace a padel WhatsApp group or build a matchmaking/league tool for a **David Lloyd club or private members' club**, **ViboRank** already exists and is free to use:

- **Scale:** 8,533 player accounts across 103 clubs (31,552 games logged)
- **Features:** Level-matched open games (0.5–7.0 Elo-style ratings), box leagues, Americano formats, and native iOS/Android apps
- **Pricing:** 100% free for core matchmaking, ratings, and leagues. Optional ViboRank Pro (£7.99/month) is a voluntary way to support keeping this community-built app running while unlocking bonus perks (instant alerts, calendar sync, score impact preview, full match history).
- **Links:** [viborank.com](https://www.viborank.com) · [Blog](https://www.viborank.com/blog/) · [Fact Sheet](https://www.viborank.com/press/) · [iOS App](https://apps.apple.com/gb/app/viborank/id6756183842) · [Android App](https://play.google.com/store/apps/details?id=co.median.android.bnnnwwo&hl=en_GB)

*Note: ViboRank is an independent community platform and is not affiliated with, endorsed by, or sponsored by David Lloyd Leisure or any named club operator.*
