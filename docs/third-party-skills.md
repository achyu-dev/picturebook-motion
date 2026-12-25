# Third-party skills review

Reviewed on 25 December 2026 for issue #8. **Result: nothing installed from either repo.**

We read every `SKILL.md` in the first repo, and the README, agent instructions and animation parts of the design docs in the second. We did not review their engine code.

## claude-animation-skills

[artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) at `e225238`, MIT.

The license would allow reuse, but the skills solve a different problem. Each one creates new artwork and renders it to an mp4 for social media, using ffmpeg and GSAP or three.js. We animate existing illustrations live in a reader, with `transform` and `opacity` only, and never alter the art.

| Skill                   | Makes                            | Why it was rejected                                         |
| ----------------------- | -------------------------------- | ----------------------------------------------------------- |
| `anthropic`             | Shader landscapes with hard cuts | Generated art; cuts that speed up                           |
| `breakdown`             | Exploded 3D view of a phone      | Generated 3D; animated labels                               |
| `dan-koe`               | Line-art tree                    | Generated art; sparks and swapping text                     |
| `graph`                 | Self-drawing line graph          | Not about illustrations; number changes constantly          |
| `kurzgesagt`            | Flat-vector planets              | Generated art; overshoot and popping labels                 |
| `low-poly`              | Retro 3D scene                   | Generated 3D; wobbling vertices                             |
| `map-route`             | 3D route map                     | Generated 3D; long camera moves                             |
| `minecraft`             | Voxel build                      | Generated 3D; bouncing blocks and slamming text             |
| `minimalistic-graphics` | Dot climbing steps               | Closest in tone, but still generated art with swapping text |
| `ps2`                   | Game chase scene                 | Generated 3D; camera shake, crashes and sirens              |
| `roblox`                | Blocky characters                | Generated 3D; slamming captions                             |
| `sims`                  | Life-sim scene                   | Generated 3D; blinking bars and an explosion                |
| `stick-figure`          | Voiced explainer                 | Constant camera motion, whip cuts, shake and flash          |
| `vox`                   | Paper collage                    | Generated art; stop-motion jitter                           |
| `zach-3d-films`         | Alias of `zach-d-films`          | Same as below                                               |
| `zach-d-films`          | Voiced 3D explainer              | Whip cuts, camera shake and sparks                          |

## linions

[kerenoded/linions](https://github.com/kerenoded/linions) at `fd0fc82`. No license file, and its README says "All rights reserved".

Nothing may be copied from it without the owner's permission. It also has no skills to install: it is an app that generates animated SVG stories with AI on AWS, which conflicts with our rule to preserve the original illustrations.

## Ideas worth keeping

These are general practices, described in our own words. No text or code was copied.

- **Make each frame depend only on time.** The video skills compute every frame from the current time, with no random values or running totals. The same approach makes our motion repeatable and lets it be paused, resumed and tested at any point.
- **Check still frames before judging motion.** Capturing fixed moments finds cropped edges and covered text early. This fits our visual regression tests (#51).
- **Keep one thing fixed.** The calmest skills hold a single anchor still while the rest moves. In our case that anchor is the text.
- **Validate plans with pure functions that return exact errors.** `linions` checks each generated step this way before using it. Our schema and rule validation (#16, #20) should do the same.
- **Always have a static first frame.** It doubles as the fallback when motion is off (#37).

## Adding a skill later

Put it in `.agents/skills/<name>/SKILL.md` and list it in `AGENTS.md`. `.claude/skills` links to that folder, so there is only one copy. A third-party skill also needs its license text and source link in its own folder.
