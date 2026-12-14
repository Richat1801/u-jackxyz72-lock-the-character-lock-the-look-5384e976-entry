# Lock the Character, Lock the Look

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Richat1801/u-jackxyz72-lock-the-character-lock-the-look-5384e976-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Richat1801/u-jackxyz72-lock-the-character-lock-the-look-5384e976-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A reusable AI-video character-consistency formula (998 characters) for an
original character, Pippa. Dense numbered steps with concrete defaults:
identity anchors and a frozen reference sheet, a shot prompt template with
negative prompt, continuity rules (fixed seed, reference image, IP-Adapter /
LoRA weights, wardrobe/prop/background locks, transitions), sound (one cloned
voice profile, dialogue timing, lip-sync checks, ambience/music/SFX levels),
quality control (upscale, interpolation, flicker fixes, export settings), and
a troubleshooting checklist. The program assembles the formula from
structured sections and self-checks length (≤1000 chars) and coverage of every
judged area before writing.

## Run

Requires Node 22+ (standard library only, deterministic, no network).

```sh
node main.ts
# writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=./out node main.ts
# writes ./out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
