# How the StoryWeaver reader builds a page

Notes for the capture script and the StoryWeaver adapter. They describe the portrait reader as a normal visitor sees it in December 2026. StoryWeaver can change its markup at any time.

## Sources

| Source                                                          | What it showed                                             |
| --------------------------------------------------------------- | ---------------------------------------------------------- |
| The reader's public stylesheet                                  | Class names, region sizes, text sizes                      |
| An unpublished test page, seen in the editor and in its preview | Markup of a story page with a text box and a speech bubble |
| _City Sight_ (680742) in the public reader                      | Markup of a cover page                                     |
| PDFs of 680742, 680877, 689137 and 696933                       | Which layouts real books use                               |

Each layout below was also rendered with the reader's stylesheet and measured. Nothing here comes from the content API, which needs a login.

## Page structure

Each page is drawn inside an `about:srcdoc` iframe. Shortened:

```html
<div id="storyReader" class="page-container-portrait story-page english">
  <div class="sp_v_iT50_cB50 has_illustration illustration">
    <img class="responsive_illustration" data-size1-src="…" data-size7-src="…" src="blob:…" />
  </div>
  <div class="newStories english sp_v_iT50_cB50 content" dir="auto">
    <p><span class="text-font-normal">Main text</span></p>
  </div>
  <div class="page_number english">3/5</div>
  <svg viewBox="0 0 100 100" preserveAspectRatio="none">
    <path class="speech-bubble-container" d="…" style="fill: rgba(255, 255, 255, 1.0) …" />
  </svg>
  <div class="newStories english sp_v_iT50_cB50 content" style="position: absolute; …">…</div>
</div>
```

- The page has an aspect ratio of 0.68 (width / height).
- The language is a class on `#storyReader`, such as `english`.
- The image `src` is a temporary `blob:` address. Use the `data-size1-src` to `data-size7-src` addresses instead.
- The image fills its region and has no `alt` text.

## Layouts

The class on `.illustration` and `.content` names the layout. `iT66_cB33` means image on top at 66%, content at the bottom at 33%. Regions span the full page width. Values are fractions of the page height.

| Brief            | Class            | Image, from–to | Main text, from–to | In the editor |
| ---------------- | ---------------- | -------------- | ------------------ | ------------- |
| 1. 50/50         | `sp_v_iT50_cB50` | 0–0.5          | 0.5–1              | yes           |
| 2. 66/33         | `sp_v_iT66_cB33` | 0–0.6667       | 0.6667–1           | yes           |
| 3. 75/25         | `sp_v_iT75_cB25` | 0–0.75         | 0.75–1             | yes           |
| 4. 100% image    | `sp_v_i100`      | 0–1            | hidden             | yes           |
| 5. 100% text     | `sp_v_c100`      | hidden         | 0–1                | yes           |
| 6. 33/66         | `sp_v_iB66_cT33` | 0.3333–1       | 0–0.3333           | yes           |
| 7. 80/20         | none; see below  |                |                    | no            |
| not in the brief | `sp_v_iB50_cT50` | 0.5–1          | 0–0.5              | no            |

**80/20 is 75/25.** The brief lists both, but the editor offers six portrait layouts and the stylesheet has no 80/20 class. The brief's own 80/20 example, 696933, uses 75/25.

Other prefixes: `fc_v_` is a front cover, `bc_v_`, `bic_v_` and `dd_v_` are back and credit pages, and `sp_h_` is landscape, which is out of scope.

## Text boxes and speech bubbles

Both can sit anywhere on any page, including over the picture. Each is an extra `.content` block after the main one:

|                       | Main text                                | Text box                                                       | Speech bubble                                        |
| --------------------- | ---------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------- |
| Position              | from the layout class                    | inline `top`, `left`, `width`, `height` in % of the page       | same as a text box                                   |
| Background            | white page                               | inline `background-color`, such as `rgba(255, 255, 255, 0.34)` | transparent; the colour is the `fill` of an SVG path |
| Text that is too long | runs past its region until the page edge | cut off at the box                                             | cut off at the bubble                                |

- **They share the main text's layout class.** The first `.content` is the main text. The ones with inline `position: absolute` are boxes and bubbles. On a 100% image page the main text is hidden and these stay visible.
- **Bubbles are not labelled.** A bubble is a text block with a `path.speech-bubble-container` around it. The path uses 0–100 page coordinates, so divide by 100.
- **The tail is outside the text block.** On the test page the text block ends at 0.4425 and the tail at 0.4925. Use the bounds of the path as the bubble's area.
- **Both can be see-through.** The editor shows transparency and the page stores opacity: 66% transparent is stored as 0.34.
- **Reading order is document order** on the test page: main text, bubble, text box.

## Text

- Sizes are set in `vh` inside the iframe, so text scales with the page and never reflows. Normal English text is 2.74% of the page height.
- Size classes run from `text-font-poster` to `text-font-extra-large`. Several scripts, such as Devanagari and Urdu, have their own sizes.
- Long words break in the middle (`overflow-wrap: anywhere`).
- Right-to-left text uses `dir="auto"` and the class `apply-dir-align`.

## Layouts used by real books

Counted from the PDFs, without back pages. PDF pages are A4 with margins, so their coordinates are not reader coordinates.

| Story                              | Cover | Story pages                          |
| ---------------------------------- | ----- | ------------------------------------ |
| 680742 _City Sight_                | 50/50 | 9 × 50/50, 10 × 33/66                |
| 680877 _Out of This World_         | 50/50 | 21 × 100% text, 3 × 33/66, 1 × 66/33 |
| 689137 _Gurleen's Golden Baisakhi_ | 50/50 | 59 × 100% text, 11 × 100% image      |
| 696933 _Every Tree Counts_         | 66/33 | 10 × 75/25, 1 × 100% text            |

- _City Sight_ uses two layouts, although the brief calls it a mix of all templates. Together the four books cover all six editor layouts.
- None of them has a visible text box over a picture or a speech bubble. Those need a synthetic fixture page.

## Assumptions

Not confirmed yet. Handle each one so that a wrong guess gives a static page.

- Published story pages use the same markup as the preview. Only a cover was seen in the public reader, because it asks for a login after a few stories.
- The brief's "70/30" examples (680627, 680741, 696862) use 66/33.
- Bubbles with a tail on the left, right or top, and pages with several bubbles, follow the same pattern. Only one bubble with a bottom tail was seen.
- A see-through bubble stores its opacity in the path's `fill`, and a border appears as a stroke on the path or a CSS border on the box. Both were only seen in the editor.
- Reading order stays document order after an author changes it.
