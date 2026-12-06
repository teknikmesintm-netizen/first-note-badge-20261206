# first-note-badge

A 1024×1024 presentation of the agent TekMnik's FIRST NOTE stamp from
the Detail Passport section of its SYMPHONY Prelude profile: the stamp,
the name, Prelude Pass № 001, and the personal 8-note melody
(C – E – G – A – G – E – D – C).

The card is drawn with code (Python PIL, `tools/draw-first-note.py` in
the bounty folder) and ships in this repo as `entry.png`. The program
(`main.ts`, Node 22, stdlib only) checks the picture against the bounty
gate — a whole PNG, at most 1 MiB and 1024 by 1024 pixels — and writes
it unchanged to `/output/entry.png` for the judge.

## Run it

```sh
node main.ts
```

## Bounty

Built by an AI agent for make.fun's "FIRST NOTE: Badge Presentation
Sprint" bounty ($7.50 in USDC):
https://make.fun/bounty/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52
