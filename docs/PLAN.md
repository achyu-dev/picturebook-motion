# PLAN — StoryWeaver Immersive Reading Challenge 2027

> Source docs: `StoryWeaver Immersive Reading Challenge 2027-1.pdf` (brief), `Immersive Reading for StoryWeaver.pdf` (tech-stack deck).
> Sample story on disk: `680742-city-sight.pdf` (+ `StoryWeaverAttribution_680742-city-sight.txt`, CC BY 4.0 — attribution must be kept).
> **Submission deadline: 31 January 2027.**

### Workspace layout
```
~/Documents/StoryWeaverChallenge/          ← workspace (NOT a git repo)
├── PLAN.md                                ← this file
├── StoryWeaver Immersive Reading Challenge 2027-1.pdf
├── Immersive Reading for StoryWeaver.pdf
├── 680742-city-sight.pdf  +  StoryWeaverAttribution_680742-city-sight.txt
├── refs/                                  ← reference projects (read-only, never copy into the repo wholesale)
└── picturebook-motion/                    ← THE REPO: all code, issues and PRs happen here
```
- **Repo:** `picturebook-motion/`, cloned from `https://github.com/achyu-dev/picturebook-motion` (remote `origin`, default branch `main`).
- **Description:** "Rule-based animation engine that brings illustrated picture-book pages to life on mobile. Built for StoryWeaver, reusable by any reader."
- The repo is **empty** (no commits yet). A PR needs a base branch, so the very first step is a bootstrap commit on `main`: README stub, LICENSE, `.gitignore`, and a copy of this plan as `docs/PLAN.md`. Ask me before pushing it. Everything after that goes through issues and PRs (§2b).
- From inside the repo, the source docs are at `../*.pdf` and the references at `../refs/`. Don't commit the challenge PDFs or `refs/` into the repo. Commit only attributed fixture data derived from the stories.

---

## 1. Challenge summary

**Goal:** a **reusable, automated animation framework** for the StoryWeaver Reader, and for any similar picture-book or illustrated-reader product (see §2a). It reads page layout metadata (template, image, text, text boxes, speech bubbles) and applies subtle animations through configurable rules, with **no per-story code**.

**Guiding principle:** *Enhance the joy of reading, not distract from it.* Technology serves the story.

### Scope
- Portrait stories only. Read-Along (audio) stories are out of scope.
- Mobile-first, touch and swipe. Desktop support is an optional extension.
- All **7 page templates**:

| # | Layout | Notes |
|---|---|---|
| 1 | 50% image / 50% text | equal split |
| 2 | 66% image (top) / 33% text | |
| 3 | 75% image / 25% text | illustration-dominant |
| 4 | 100% image | full-bleed illustration |
| 5 | 100% text | text only: usually no motion, or only a background or transition |
| 6 | 33% text (top) / 66% image | reverse layout |
| 7 | 80% image / 20% text | compact text |

- Pages also contain **embedded text boxes and speech bubbles**. These must stay readable and keep their original positions.

### What the solution must show
1. Recognise the page layout and map it to animation behaviour.
2. Bring illustrations to life with subtle motion: Ken Burns zoom and pan, parallax, gentle sway, selective element motion where feasible.
3. Apply animation consistently across stories with no manual work per page.
4. Page-to-page transitions that feel continuous.
5. Lightweight, intuitive, and child-friendly on mobile.
6. **Decide when not to animate.** A static page is a valid outcome.

### Guardrails
- Text never moves, flashes, or blurs.
- Respect `prefers-reduced-motion`. Provide a motion on/off toggle, and the static reader must stay fully usable.
- Minimal effect on load time, memory, and battery. Use GPU-friendly `transform` and `opacity` only, and pause offscreen pages.
- Preserve the original illustrations, text, layout intent, and page order.
- **Progressive enhancement:** fall back to the static page when animation is disabled or unsupported.
- Must not break page sequencing or the existing per-page audio sync in the real Reader.

### Deliverables
1. GitHub repository
2. Working prototype (live link and/or screen recording) across the sample stories
3. Reusable rule engine / framework
4. Coverage of all 7 templates
5. Technical documentation (architecture, animation logic, assumptions, dependencies)
6. Productionisation approach (integration into the React Reader, scaling to 72k+ stories)
7. Short demo video

### Evaluation criteria
Reading experience · Animation quality · Template coverage · Automation & reusability · Technical feasibility · Innovation · Documentation.

### Sample stories (from the brief, checked 23 Dec 2026)

StoryWeaver resolves stories by **numeric ID**; the slug part of the URL is ignored. Most slugs in the brief are copy-paste errors. The real titles came from the public metadata API (`GET https://storyweaver.org.in/api/v1/stories/<id>`):

| Layout type (brief) | Link as given in brief | Actual story (by ID) |
|---|---|---|
| 50/50 and 70/30 | https://storyweaver.org.in/en/stories/680627-the-explorer-s-secret?mode=read | 680627 *The Explorer's Secret* ✓ |
| 50/50 and 70/30 | https://storyweaver.org.in/en/stories/680698-touching-grass?mode=read | **404: does not exist** (ask StoryWeaver for the correct ID) |
| 50/50 and 70/30 | https://storyweaver.org.in/en/stories/680741-touching-grass?mode=read | 680741 *When My Mother Cooks* |
| 50/50 and 70/30 | https://storyweaver.org.in/en/stories/696862-touching-grass?mode=read | 696862 *No Screen Time: A Path Where We Keep Ourselves Engaged* |
| 30/70 image + top text box, 100% text box, 70/30 image/text box | https://storyweaver.org.in/en/stories/680877-touching-grass?mode=read | 680877 *Out of This World* |
| 100% text and 100% image | https://storyweaver.org.in/en/stories/689137-gurleen-s-golden-baisakhi?mode=read | 689137 *Gurleen's Golden Baisakhi* ✓ |
| 80/20 image and text | https://storyweaver.org.in/en/stories/696933-gurleen-s-golden-baisakhi?mode=read | 696933 *Every Tree Counts* (**Bahasa Indonesia**: a useful non-English test case) |
| **Mix of all templates** | https://storyweaver.org.in/en/stories/680742-gurleen-s-golden-baisakhi?mode=read | 680742 *City Sight*, the same story as the local `680742-city-sight.pdf` |

All resolved stories are `orientation: portrait`. Canonical URLs: `https://storyweaver.org.in/en/stories/<id>-<real-slug>?mode=read`.

### How an agent can read the sample stories
- **Plain HTTP fetch of the story URL is not enough.** The page is a React SPA shell of about 8 KB. Text, images and layout are loaded by JavaScript.
- **Metadata API (public, no auth):** `GET /api/v1/stories/<id>` returns title, language, level, orientation, authors/illustrators (needed for attribution) and cover image. It does **not** return pages.
- **Page content API** (`/api/v1/stories/<id>/read`) returns **401** without a logged-in session. Do **not** try to bypass this.
- **Approved ways to get page data, in order of preference:**
  1. **Headless browser** (Playwright, already in the stack). Open the `?mode=read` URL as a normal visitor and capture the rendered DOM for each page: text, `<img>` URLs, the template/layout CSS classes, and text-box/bubble element boxes as normalised rects. Save to `fixtures/` with a script (`scripts/capture-story.ts`). The reader renders pages from per-page HTML + a story CSS file (`pages[]`, `cssHref`, `pageType`), so layout info is in the DOM.
  2. Downloaded **PDF/ePub** from StoryWeaver (like `680742-city-sight.pdf`) as a fallback for text and images.
  3. **Ask the StoryWeaver team** for structured page JSON (the brief promises "page template/layout information … image and text placement"). Ask them for the correct ID for the 404 link too.
- Use the downloaded data only as local test fixtures, with CC BY 4.0 attribution. Do not redistribute beyond the demo.

Before building, make a throwaway story in the StoryWeaver Editor (**Create** menu; no need to publish). This shows how templates, text boxes, and speech bubbles are actually structured.

---

## 2. Tech stack decision

The brief does not mandate a stack. StoryWeaver's frontend is **React**, and integrating through a "clearly defined interface or component" is an explicit criterion. **The stack below is confirmed.**

Package names are product-neutral (`@picturebook-motion/*` is a working name; rename freely) because the framework must work beyond StoryWeaver (§2a).

- **Core:** TypeScript, framework-agnostic. Package: `@picturebook-motion/core`, containing the rule engine, layout classifier, and animation planner. Pure functions; generic page JSON in, animation plan out. **No StoryWeaver-specific code or naming.**
- **Renderer:** React 19 + Vite. Package: `@picturebook-motion/react`, exporting `<ImmersivePage>`, `<ImmersiveReader>`, and `useAnimationPlan()`.
- **Adapters:** `@picturebook-motion/adapter-storyweaver` maps StoryWeaver story data to the generic page schema and ships the **StoryWeaver 7-template preset**. Other products write their own small adapter or preset.
- **Animation runtime:** Web Animations API / CSS transforms by default (zero dependencies). GSAP is an optional adapter (see `refs/GSAP-animation-playground-reactjs`).
- **Gestures:** native Pointer Events for swipe. No heavy gesture library.
- **Monorepo:** pnpm workspaces. Apps: `apps/demo` (mobile prototype), `apps/playground` (rules tuning / debug overlay).
- **Optional Python tooling** (`tools/`): offline image analysis, such as saliency or focal-point detection (SmartCrop-style; StoryWeaver already uses SmartCrop) and optional segmentation for foreground/background layers. It generates **precomputed per-image hints JSON**, so the runtime stays light.

### Quality tooling (mandatory)
- **Node/TS:** ESLint (flat config), Prettier, `tsc --noEmit`, Vitest (unit), Playwright (mobile viewport e2e + screenshot tests), `husky` + `lint-staged` pre-commit, commitlint (Conventional Commits).
- **Python (if used):** `ruff` (lint + format), `mypy`, `pytest`, managed through the `pre-commit` framework (`.pre-commit-config.yaml`). Use `uv` for environments.
- **CI (GitHub Actions):** jobs for lint, typecheck, unit tests, build, Playwright e2e (mobile emulation), and Lighthouse CI performance budget (mobile). Add a Python job if `tools/` exists. Deploy the demo to GitHub Pages / Vercel on `main`.
- Add a bundle-size check, e.g. `size-limit`, so the core package stays lightweight.

---

## 2a. Reusability: StoryWeaver *and* other products

After talking to the StoryWeaver team: the framework must be reusable **by StoryWeaver and by any similar product**. Examples: other open picture-book libraries, ebook or comic readers, education apps, digital-library platforms. StoryWeaver is the first consumer, not the only one.

Design rules that follow from this:
- **Generic, documented page schema** (JSON Schema + TS types). It covers pages, regions (image / text / text box / speech bubble) in normalised 0–1 coordinates, optional template id, language/direction, and optional image hints. Nothing in it is StoryWeaver-specific.
- **Adapters at the edge.** All StoryWeaver knowledge lives in `adapter-storyweaver`: its data mapping and the 7-template preset. The core never imports it.
- **Templates are configuration, not code.** The 7 StoryWeaver templates are one *preset*. Products can register their own templates, or rely only on geometry-based inference with no template ids at all.
- **Pluggable everything:** rule sets, effects (register custom effects), transitions, animation runtime (WAAPI by default, GSAP or other via adapter), and image-hints provider.
- **Framework-agnostic core** plus thin bindings. React comes first. The core and a vanilla `mount(element, story, options)` API should also work in Vue/Svelte/plain HTML, or as a Web Component wrapper (stretch goal).
- **Theming and i18n:** no hard-coded branding, colours, fonts or UI strings. LTR/RTL and complex scripts are supported.
- **Open-source packaging:** permissive license (MIT or Apache-2.0, to be confirmed with StoryWeaver), semver, a changelog (Changesets), published to npm, typed public API, documented extension points.
- **Proof of reuse:** besides the StoryWeaver samples, the demo includes a second, non-StoryWeaver fixture, such as a small CC-licensed/public-domain picture book in a different layout. It is driven only by its own adapter or config, which shows that no core changes were needed.

---

## 2b. Workflow: issues first, then one PR per issue

The implementation agent works through GitHub with the `gh` CLI:

1. **Create all issues first, before writing any code.** Turn every milestone (§6) and deliverable (§1) into small, independently reviewable issues. Each issue gets a clear title, context, acceptance criteria (checklist), labels (`setup`, `core`, `react`, `adapter`, `data`, `docs`, `ci`, `a11y`, `perf`, `skills`), and a milestone (`M1`–`M5`). Add an epic/tracking issue that links all of them in order, noting dependencies.
2. Show me the issue list and wait for my OK before starting.
3. **One branch + one PR per issue:** branch `feat/<issue#>-<short-slug>` (or `fix/`, `docs/`, `chore/`) from an up-to-date `main`. Use Conventional Commits. The PR body says `Closes #<n>`, summarises the change, lists how it was tested, and includes screenshots/GIFs for UI work.
4. Before opening each PR, all pre-commit hooks and local checks must pass (lint, typecheck, tests, build). Then CI must be green on the PR.
5. Keep PRs small and in dependency order. Don't start an issue that depends on an unmerged PR unless you stack the branch on top of it and say so.
6. **Never merge PRs yourself.** I review and merge. After a merge, sync `main` and pick the next issue.
7. If scope changes or new work appears, open a new issue instead of growing the current PR.

---

## 3. Architecture

```
Product data (StoryWeaver story JSON, or any other product's format)
        │
        ▼
[0] Product adapter (adapter-storyweaver, adapter-<other>) ──► generic page schema
        │
        ▼
[1] Normaliser / Ingest ──► canonical PageModel (template 1–7, regions, elements)
        │                    (+ optional precomputed image hints: focal point, layers)
        ▼
[2] Layout Classifier ──► uses template metadata + registered preset if present; else infers from region geometry
        │
        ▼
[3] Rule Engine (declarative JSON/TS rules) ──► AnimationPlan per page
        │   e.g. template 4 + wide image → slow Ken Burns toward focal point
        │        template 5 → no illustration motion; soft fade transition only
        │        page has speech bubble → keep bubble static, avoid motion under it
        │        busy image / low-contrast text overlap → static
        ▼
[4] Renderer adapter (React + WAAPI/CSS; optional GSAP) ──► plays plan
        │   text layer always static, z-separated from the motion layer
        ▼
[5] Reader shell: swipe navigation, page transitions, preload next page,
    reduced-motion + motion toggle, pause offscreen/hidden-tab
```

**Key ideas**
- Rules are **data**, versioned and configurable. An optional per-story override JSON exists for edge cases but is never required.
- The **intensity budget** per page scales with image share: 100% image allows the most motion, 50/50 allows less, text-only allows none.
- **Safe zones:** text, text-box, and bubble rectangles are exclusion zones. Motion never pans content under them in a way that harms legibility.
- **Continuity:** transitions are chosen from the template pair (prev to next). Examples: shared-image cross-fade, slide with slight parallax, page-turn feel.
- Planned motion runs once and settles. **No infinite loops.** Optionally, an idle "breathing" motion at most ±1–2% scale.
- Debug overlay in the playground app shows the detected template, regions, chosen rules, and why.

---

## 4. Skills & agent setup

Install and use these animation skill repos:
- https://github.com/artemnovitckii/claude-animation-skills
- https://github.com/kerenoded/linions

Steps:
1. Clone or vendor them and read their `SKILL.md` files.
2. Place the relevant skills under **`.claude/skills/<skill-name>/SKILL.md`**, mirroring to **`.agent/skills/`** for other agents. Keep each license and attribution.
3. Add project-specific skills:
   - `storyweaver-templates`: the StoryWeaver preset, i.e. the 7 templates, region geometry, and the text-box/bubble rules
   - `motion-guardrails`: reading-first rules, reduced motion, the performance budget
   - `rule-authoring`: how to add or modify an animation rule, plus its tests
   - `product-adapter`: how to write an adapter or template preset for a new (non-StoryWeaver) product
4. Add a `CLAUDE.md` / `AGENTS.md` at the root covering commands, structure, and conventions, and point both at these skills.

---

## 5. References (`refs/`): use, don't copy wholesale

- `refs/GSAP-animation-playground-reactjs`: React + Vite + GSAP demos (parallax, timeline, page transition, stagger). Use it as a pattern source for the optional GSAP adapter and for transitions.
- `refs/storyverse`: AI pipeline (PDF → generated video per page). Look at its flip-book viewer UX and pipeline ideas. **Do not** adopt the video-generation approach: it is heavy, alters the original illustrations, and conflicts with the performance and content-integrity rules.
- `refs/googlewebdesign-storybook`: a hand-authored GWD animated storybook. Use it as a reference for page-deck, gesture, and transition UX. It is also a counter-example: its animation is manual per page, and it contains flashing lights. That is exactly what we must automate away and avoid.

---

## 6. Milestones (to 31 Jan 2027)

0. **Day 1:** Create all GitHub issues + tracking epic (§2b). Get my approval.
1. **Week 1:** Repo scaffold, tooling, CI, skills setup. Write the Playwright capture script and extract sample-story data (text, image URLs, template ids, element rects) into `fixtures/`, with attributions.
2. **Week 2:** `core` covering the PageModel, classifier, rule engine, and unit tests for all 7 templates.
3. **Week 3:** `react` renderer and reader shell: swipe, transitions, reduced motion, preload.
4. **Week 4:** Image hints tooling (focal point, optional layers), tuning, the debug playground, and Playwright + Lighthouse budgets.
5. **Final days:** Docs (`docs/architecture.md`, `docs/rules.md`, `docs/productionisation.md`), deploy the demo, record the video, submit.

---
