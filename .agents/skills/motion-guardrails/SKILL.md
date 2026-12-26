---
name: motion-guardrails
description: Reading-first limits for every animation in this project - what may move, how it settles, when to stay static, reduced motion, and performance. Use when adding or changing a rule, effect, transition, renderer or player, and when reviewing motion.
---

# Motion guardrails

Motion supports reading. If an effect breaks a limit below, reduce it or drop it. A static page is a valid result.

## Never

- Move, scale, fade, blur or flash text on a page that is being read. This includes text boxes and speech bubbles.
- Flash, shake, or move quickly.
- Loop without end. Motion runs once and settles.
- Animate anything except `transform` and `opacity`.
- Change the illustration, the text, its line breaks or the page order.
- Add a rule for one story or one page.

A page turn may move a whole page with its text on it. The text must not scale, blur or move by itself.

## What may move

- Only the illustration, inside its own region and clipped to it. Text is on a separate layer that is never transformed.
- No gaps at the edges. With `translate() scale(s)` around the centre, move at most `(s - 1) / 2` of the region's size in each direction, and keep `s` at 1 or more.
- Start or end at `scale(1)`, so that the reader sees the whole picture.
- The larger the image's share of the page, the more motion is allowed: most at 100% image, less at 50/50, none for text only.
- Optional breathing stays within 2% scale and ends too.

## Text over the picture

| On the page                                    | Do                                                                          |
| ---------------------------------------------- | --------------------------------------------------------------------------- |
| See-through box or bubble                      | Keep the picture still, or almost still. Moving lines behind words distract |
| Solid box or bubble                            | Small motion only. The box stays while the picture moves behind its edge    |
| Bubble with a tail                             | Keep the speaker in place, or the tail points at nothing                    |
| Bubble over the focal point, or a covered page | Static                                                                      |

The protected area of a bubble includes its tail.

## Stay static when

- the image is missing, tiny or failed to load;
- the page is text only or its text is dense;
- the layout is unknown and the regions are unclear;
- a limit cannot be checked.

Record the reason, as for any other decision.

## Reader control

- `prefers-reduced-motion: reduce` turns motion off, also when it changes while reading.
- A visible toggle turns motion off at any time. WCAG 2.2.2 requires a way to stop automatic motion that lasts more than five seconds.
- With motion off or unsupported, show the complete original page. Never hide content until an animation reveals it.

## Performance

- Pause when the page is offscreen or the tab is hidden. Animate only the current page and a running page turn.
- Stay close to 60 fps on a mid-range phone. Do no layout work while animating.
- Set `will-change` just before an animation and remove it afterwards.
- Cancel animations and disconnect observers when a page is removed.
- Text and image appear without waiting for the motion code. No layout shift.

Duration, easing and scale limits are tuned in issue #48. Bundle and load budgets are set in #28 and #52. Until then, choose the slower and smaller option.

## Check your change

1. Compare text positions before, during and after the motion. They must be identical.
2. Turn on reduced motion, then the toggle. The page is complete and still.
3. Look at a page with a see-through box and one with a bubble.
4. Watch it to the end. It settles, and nothing keeps running.
5. Switch tabs and turn pages quickly. Nothing piles up.
