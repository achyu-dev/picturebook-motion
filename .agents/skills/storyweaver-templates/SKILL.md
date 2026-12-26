---
name: storyweaver-templates
description: The StoryWeaver page layouts - template classes, region geometry in 0-1 coordinates, and how to recognise text boxes and speech bubbles. Use when working on the StoryWeaver adapter or preset, the capture script, fixtures, or tests that need realistic StoryWeaver pages.
---

# StoryWeaver templates

The evidence, markup and open assumptions are in [docs/storyweaver-pages.md](../../../docs/storyweaver-pages.md). Read it before you change how pages are captured or mapped.

This knowledge belongs in `packages/adapter-storyweaver`, the capture script and fixtures. It never goes into `packages/core`.

## Geometry

Rects are `x, y, width, height` as fractions of the page. The page aspect ratio is 0.68.

| Brief        | Class            | Image rect           | Main text rect       |
| ------------ | ---------------- | -------------------- | -------------------- |
| 50/50        | `sp_v_iT50_cB50` | 0, 0, 1, 0.5         | 0, 0.5, 1, 0.5       |
| 66/33        | `sp_v_iT66_cB33` | 0, 0, 1, 0.6667      | 0, 0.6667, 1, 0.3333 |
| 75/25, 80/20 | `sp_v_iT75_cB25` | 0, 0, 1, 0.75        | 0, 0.75, 1, 0.25     |
| 100% image   | `sp_v_i100`      | 0, 0, 1, 1           | none                 |
| 100% text    | `sp_v_c100`      | none                 | 0, 0, 1, 1           |
| 33/66        | `sp_v_iB66_cT33` | 0, 0.3333, 1, 0.6667 | 0, 0, 1, 0.3333      |
| not in brief | `sp_v_iB50_cT50` | 0, 0.5, 1, 0.5       | 0, 0, 1, 0.5         |

- 80/20 has no class of its own. Give it the same behaviour as 75/25.
- "70/30" in the brief means 66/33, and "30/70" means 33/66.

## Mapping a page

1. Read the layout class from `.illustration` or the first `.content`. Covers (`fc_v_`), back pages (`bc_v_`, `bic_v_`, `dd_v_`) and landscape (`sp_h_`) are not story templates.
2. The first `.content` is the main text. Leave it out on `sp_v_i100`, where it is hidden.
3. Every other `.content` with inline `position: absolute` is a text box or a bubble. Divide its percentages by 100.
4. It is a bubble if a `path.speech-bubble-container` encloses it. Use the bounds of the path, tail included, as its rect.
5. Keep the opacity of its background: from `background-color` for a box, from the path's `fill` for a bubble.
6. Keep document order as the reading order.
7. Take the image from the `data-size…-src` attributes, not from `src`.

An unknown class is not an error. Pass on the regions without a template id and let the classifier decide.

## Common mistakes

- Treating every `.content` as main text, because boxes and bubbles carry the same layout class.
- Protecting only the text of a bubble and forgetting its tail.
- Reading the editor's transparency as opacity. They are opposites.
- Taking coordinates from a PDF. Its pages have margins and another aspect ratio.
- Re-wrapping text. Line breaks are part of the page.

## Test pages

Cover all rows of the table, plus: a box and a bubble over the picture, a see-through box, a 100% image page with a bubble, long text, a right-to-left script and an Indic script. The sample books have no bubbles, so mark such pages as synthetic.
