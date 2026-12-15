# Twin Peaks — 12 scenes · 651 details · 5–10 differences per hunt · 7 kinds of change · 4 modes · hints, combos & stars

[![Competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![Rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/axeomi1/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![Reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/axeomi1/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Two pictures, almost twins. Somewhere between the original and the
"changed?" copy, a cat vanished, a boat renamed itself, a lantern
turned pink. Find every difference before your combo cools.

My entry for the make.fun bounty
[best-spot-the-difference-game-20261215-0400](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## The hunt

- **Twin panels, one truth** — both pictures render from the same
  scene data; the right panel carries the mutations. Click either
  side: found differences get a numbered green ring on **both**
  panels, and the big red counter always shows how many are left.
- **7 kinds of change** — vanish, recolor, move, resize, flip,
  label-swap (signs and boat names change their words) and appear.
- **Combo & score** — finds within 8 seconds chain a multiplier;
  misses cost points (and seconds in Blitz) and shake the board.
- **Hints** — a golden pulsing ring with an arrow, limited per
  difficulty, −75 pts each. Stars reward accuracy, speed and
  unaided clears; badges track eagle eyes and marathon hunters.

## Modes

- **Campaign** — 12 scenes in order, unlock as you clear, 3 stars each.
- **Blitz Challenge** — 180 seconds across scene after scene;
  clears add 25s, misses burn time.
- **Daily Seed** — one scene and difference set per calendar day,
  identical for everyone.
- **Seeded Random** — a word-seed (amber-willow-42) shuffles scene
  and differences; share the seed, share the hunt.

Difficulty: Easy 5–6 differences / 5 hints · Normal 7–8 / 3 ·
Hard 9–10 / 2, with shrinking click radius and steeper penalties.

## Scenes

| # | Scene | Details | # | Scene | Details |
|---|-------|---------|---|-------|---------|
| 1 | Lantern Town | 60 | 7 | The Grand Library | 47 |
| 2 | Harbor Morning | 50 | 8 | Central Station | 46 |
| 3 | Pinewood Hollow | 59 | 9 | Sunflower Farm | 56 |
| 4 | Night Market | 62 | 10 | Botanical Garden | 61 |
| 5 | Snowpeak Village | 50 | 11 | Orbital Station K-9 | 54 |
| 6 | Oasis of Palms | 48 | 12 | Rainy Lantern Alley | 58 |

651 hand-placed, procedurally painted details in total — houses,
boats, snowmen, rockets, market stalls, cats — drawn on canvas from
scene data, no image assets.

## Controls

Mouse: click either picture. Keyboard: arrows move the cursor ring,
Tab switches panel, Enter guesses, H hint, M mute, Esc menu.
WebAudio chimes (mutable), progress in localStorage.

## Running it

Static files, no build step, no network: serve `game/` with any
static server (`node serve.ts` for local play) and open `index.html`.
`MAKEFUN_OUTPUT_DIR=out node main.ts` hands the entry in and writes
the dossier.
