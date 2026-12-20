# Victor Hui — Website UI/UX audit and improvement plan

**19 December 2026 · Review of commit `73b3260` · Proposal for approval**

## 1. Design direction

The site already has a recognizable visual identity. Its Golden Gate ASCII scene, warm brown and off-white palette, Figtree typography, Chinese calligraphy, personal photography and polaroids feel specific to Victor. The strongest direction is a restrained engineering portfolio with editorial photography and a few carefully chosen interactive details.

The primary audience is recruiters and engineers evaluating software engineering, data science and ML experience. The secondary audience is people exploring Victor's interests and creative work. A first-time visitor should be able to understand what Victor builds, find a relevant project and reach a résumé or contact link in well under a minute.

**Priorities**

1. Make content immediately available and navigation easy on phones.
2. Give the projects a clear hierarchy and make technical evidence easier to see.
3. Make individual work experiences easy to understand without opening every card.
4. Establish a small, consistent design system using the existing brand.
5. Refine personal details and useful motion once the core experience is working.

## 2. Research and references

I selected the following portfolios and design resources for their relevance to this website. The examples illustrate particular strengths and are not a ranked list of all designers.

| Reference | What to study | How to apply it here |
| --- | --- | --- |
| [Charles (@charles.unemployed)](https://www.instagram.com/charles.unemployed/) · [official design skills](https://github.com/LemonFace0309/charles-skills) | Layout refinement, purposeful type, removing visual clutter, motion details | Audit the actual rendered pages. Remove redundant interfaces first, then refine the existing brand. |
| [Brittany Chiang](https://brittanychiang.com/) | Concise engineering experience, relevant project images, visible roles, dates and links | Put role, scope, outcome and a résumé within easy reach. Organize the growing project collection around the strongest evidence. |
| [Paco Coursey](https://paco.me/) | Compact professional introduction, brief project descriptions and personal interests | Use a simple project archive and integrate personal interests in a natural way. The Shelf already serves this purpose. |
| [Rauno Freiberg](https://rauno.me/) · [Devouring Details](https://www.devouringdetails.com/) | Small, crafted interactions and careful attention to presentation | Preserve the sliding navigation, photo viewer and expressive ASCII entrance. Use subtle feedback throughout the rest of the site. |
| [Emil Kowalski](https://emilkowal.ski/ui/great-animations) | Motion with clear purpose, short duration and smooth interruption | Refine cursor reveals, dialogs and menu transitions. Make every core interaction responsive to input. |
| [Josh Puckett — Interface Craft](https://www.interfacecraft.dev/) | Visual judgment, hierarchy, spacing and small interaction details | Use shared alignment lines and consistent optical spacing in the header, work cards and case studies. |
| [Michelle Liu](https://www.liumichelle.com/about) | Personal photography, community storytelling and simple captions | Keep the personal photos and organization stories. Develop a distinct engineering-oriented layout and retain Victor's own visual identity. |
| [Maggie Appleton](https://maggieappleton.com/) | Visual explanations, notes, illustrations and an organized personal library | Make technical diagrams and the existing Shelf feel authored and informative. |
| [Dennis Snellenberg](https://dennissnellenberg.com/) · [Bruno Simon](https://bruno-simon.com/) | Distinctive creative entrances and clear individual identity | Treat the ASCII bridge and painted photography entrance as recognizable creative work, with immediate access to the professional pages. |

Charles's individual Instagram reels were inaccessible during this review. His public repository links to his Instagram profile and explicitly describes the skills as the ones behind his reels. I reviewed the written skills and used the animation and design principles Victor previously supplied in the conversation. This avoids guessing the contents of a particular video.

### Charles's methods applied to this site

The main lessons from Charles's [unslop skill](https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-unslop/SKILL.md) and [design principles](https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-design-principles/SKILL.md), adapted into recommendations for Victor's site:

- **Start with a screenshot.** Compare actual page states at realistic viewport sizes. An attractive component can still create a weak overall composition.
- **Remove unnecessary UI.** Shelf counts, repeated stars, decorative labels and duplicate descriptions consume attention. Keep useful section headings, dates and domain labels.
- **Choose a focal point.** Give a lead project more visual weight. A row of equal-sized cards communicates equal importance.
- **Group related information.** Keep a project title, summary, result and links close together. Save larger spacing for the boundary between unrelated sections.
- **Use a coherent type system.** Keep Figtree for professional content, the photography serif for editorial titles and monospace where technical data genuinely benefits.
- **Use meaningful images.** Real product screenshots, engineering traces, evaluation charts and personal photographs communicate credibility. Decorative icons and generic dashboard mockups add little on their own.
- **Make interaction feel immediate.** Short, intentional animations should acknowledge navigation, selection, opening photos and closing dialogs. Essential content belongs on screen immediately.

Charles credits Damir Sokolovsky's [original Unslop skill](https://github.com/heydamir/unslop), Emil Kowalski and other design resources. His adaptation uses a CC BY 4.0 license. These are the original sources for the methods, with the website recommendations here written specifically for Victor.

## 3. Current website audit

### Evidence

Reviewed the local production preview in Chromium using desktop (1440 × 1000), phone (390 × 844) and narrow phone (320 × 844) viewports. Inspected Home, Work, Projects, MissionGuard, Mars Terrain, About, the painted portfolio entrance, Photography, a work dialog and the lower About sections. Reviewed the React components, CSS, content, reveal system and media loading behavior.

The screenshots were taken with reduced motion enabled to inspect settled layouts. I separately sampled normal-motion fresh loads. The measurements below describe those local browser runs. Real network performance, Safari-specific behavior, full accessibility conformance and visitor preferences still need testing.

| Observation | Evidence | Priority |
| --- | --- | --- |
| Delayed visibility of work and projects | At 1440px, none of the 5 initial Work reveal targets or 6 initial Projects targets were fully visible at 500ms. At 1s, 2/5 and 3/6 were fully visible, respectively. All were visible by 1.5s. At 390px the first 3 Projects targets were fully visible by 1s. | P0 |
| Excessive reveal granularity | About has 77 cursor-reveal targets in the rendered DOM, including collapsed or offscreen content. Work has 10, Projects 25 and Photography 31. In one desktop About load, 14 cursors were active at 250ms. | P0 |
| Narrow mobile overflow | At a 320px viewport, About had a document width of 331px. Other tested routes fit the viewport. Intentional horizontal experience lists and research tables can remain scrollable within their own containers. | P0 |
| Small navigation | Shared navigation reduces to 10px on phones. At 390px, the About section navigation also clips its rightmost labels until horizontally scrolled. | P0 |
| Muted text | The existing `#a1a1aa` against white has a calculated contrast of 2.56:1, and `#92929e` has 3.08:1. Both are used for informational text. | P0 |
| Photography cover contrast | The current white-leaning text `#fffdf5` against `#ad9776` has approximately 2.76:1 contrast. | P0 |
| Projects have competing focal points | There are 24 real project entries, including three featured projects. The desktop featured row makes them equally prominent and compresses full dashboard screenshots into small previews. | P1 |
| Work roles require extra reading | Company title, date and summary are visible, while the actual job title is inside the detail dialog. | P1 |
| Biography contact placement | At 390px, the polaroid and handwritten greeting occupy most of the first viewport. The About greeting starts near the bottom; résumé links are further down. | P1 |
| Strong existing foundations | Native work dialogs, shared motion tokens, reduced-motion handling, visible project summaries, real screenshots, source-backed company clips, and viewport-aware company video playback already exist. | Keep |

Contrast calculations assume flat colors. Verify the rendered design over the actual gradient and grain as well.

### Home and navigation

The interactive bridge opens the site with a distinctive technical and personal identity. Keep the artwork, typography, scene controls and current entrance composition.

- Keep the top-right navigation on desktop. On phones use readable 13–14px labels with generous touch areas, wrapping into a second row where needed. Preserve the sliding active indicator.
- Keep the `v.` mark positioned consistently across pages.
- Make the selected navigation state obvious even without animation.
- Consider a more specific entrance label such as **View my work** only if it matches the existing button destination and Victor approves the copy. Keep direct access to every section in the top navigation.
- Give keyboard users an immediate way to reach main content. Verify slider/toggle labels and operation without a mouse.

Relevant files — `src/components/CompactNavigation.jsx`, `src/components/SlidingPillNavigation.jsx`, `src/components/TopHeader.jsx`, `src/styles/compact-navigation.css`, `src/App.css`.

### Work

The Work page groups experience by discipline. Company videos and logos provide immediate recognition, and the dialogs already contain useful contributions.

- Keep the discipline grouping and company visuals. Sort by recency inside each group, using the existing dates.
- Show the actual role beneath the company name on each card. Keep a short description visible across hover, touch and keyboard states.
- Give every experience a clear interaction target, with a small textual or icon indication that details are available. Use the same behavior on all cards.
- Use subject-aware cover crops and poster frames. Prefer shareable work artifacts when available. For companies with only brand media, retain the official clip or logo, and make its source clear in the detail view. The existing banners are company footage and the site has source credits in `workBannerMedia.js`.
- Consider playback on deliberate hover/focus, with good static posters for all other cards. Alternatively allow a single visible autoplay preview. Preserve the current no-title/no-player-chrome treatment on banners. Continuous nonessential motion needs a pause mechanism where applicable.

**Example card hierarchy**

```text
[Company visual]
VRChat                                  Jan–May 2026
Software Developer · Contract
Built session tracking and live monitoring for virtual worlds.
View experience →
```

The existing VRChat details support this wording. On the detail page, the documented project scale is 20–80 concurrent users per session.

**Work detail dialogs**

- Preserve the native dialog and its close/expand behavior. Test Escape, focus restoration, scrolling and repeated selection.
- Reduce the space above the title and between the contribution/outcome sections. Use 24–32px between distinct groups and 8–12px between related lines as a starting point.
- Make the role and one meaningful outcome prominent near the top. Keep complete contributions and tools below in the existing readable two-column structure.
- Read existing source copy and `docs/work-detail-design.md` before rewriting. Employer screenshots and team names are currently unavailable. No private data or fabricated product views are needed. Maintain the careful distinction between measured results and qualitative impact.

Relevant files — `src/components/WorkCollection.jsx`, `WorkCard.jsx`, `WorkCover.jsx`, `WorkBannerVideo.jsx`, `WorkProjectDialog.jsx`, `src/styles/work.css`, `src/content/workProjects.js`, `workExperienceDetails.js`.

### Projects

The projects are now the strongest source of technical evidence on the website. They span systems engineering, geospatial applications, ML and quantitative research. The main design challenge is helping visitors select the most relevant work from the full collection.

**Recommended first screen**

```text
Featured projects
┌───────────────────────┬─────────────────────┐
│ Larger real screenshot│ Exchange Matching   │
│ MarsTerrain           │ Engine · concise    │
│ 65.8% mean IoU        │ summary and links   │
│ Case study · Demo     ├─────────────────────┤
│ GitHub                │ GridCrosswalk       │
│                       │ summary and links   │
└───────────────────────┴─────────────────────┘

Software Engineering · Data Science · Quant
[Complete project collection, organized into sections]
```

- Lead with MarsTerrain for a mixed SWE/ML audience because its output is visually legible and it has a documented evaluation result. Exchange Matching Engine is a strong alternative lead for a systems-focused audience. This is an editorial choice to confirm during implementation.
- Use the segmentation output showing the original rover image, predicted mask and overlay as the main project visual. Preserve the actual application screenshot in the study.
- Make technical project preview images larger where they convey information. A full application screenshot can be paired with a readable, real detail crop.
- Give primary projects direct case-study and demo/source links where present in the content data. Choose one primary action per card, with secondary text links.
- Keep all other projects discoverable through the current categories. Add compact category jump links and consider a tighter list for smaller projects to reduce scrolling across 24 large covers. Cards inside a category can omit its duplicate category label.
- Keep the research metrics precise. MarsTerrain is **65.8% mean IoU on the frozen expert test**, as documented in the existing case study. Retain evaluation assumptions, splits and limitations throughout the project collection. Avoid generic claims about performance or accuracy where there is no verified measurement.
- On project detail pages put the screenshot or result directly after the short introduction and actions. The existing MissionGuard and Mars Terrain pages provide the architecture and research narrative for deeper reading. Reuse that structure for other projects where the available evidence supports it.
- Make the page-specific title the main heading, with the site identity as a brand link. Give pages descriptive titles and appropriate sharing metadata, accounting for the current hash routing.

Relevant files — `src/pages/ProjectsPage.jsx`, `src/content/portfolioGroups.js`, `portfolioProjects.json`, `src/components/WorkCollection.jsx`, `WorkCard.jsx`, `src/styles/work.css`, `project-study.css`, `src/pages/MissionGuardPage.jsx`, `MarsTerrainPage.jsx`.

### About

Keep the personal portrait, Chinese name, handwritten greeting, community albums and personal interests. They are among the most distinctive parts of the site.

- On large screens place the portrait and biography on a shared grid, with balanced margins and a readable paragraph width around 62–72 characters. Preserve the polaroid frame and its slight tilt.
- On mobile, show the greeting, degree, location and professional links before the large portrait, or use a smaller portrait beside the opening copy. The rest of the biography can follow.
- Keep both résumés, GitHub and LinkedIn clearly underlined and near the first biography paragraphs. Retain all existing links and labels.
- Consider condensing the professional introduction into three short paragraphs covering interests, what Victor builds and future goals. Preserve the user's hobbies, campus involvement and personal wording. Review revisions with Victor.
- Keep the section navigation stable and readable. Preserve the community subsections and past-club disclosure.

**Experience** — Keep the two-column job selector and detail panel. Region-level spacing can be tighter, with clean selected/focus states and a calmer border/shadow treatment. Use a flexible height so longer jobs do not make shorter jobs look padded. On phones make the horizontal job selection clearly scrollable, or consider a compact selector that exposes all roles. Show dates consistently and retain the responsibility/skills/achievement structure.

**Communities** — The real photos and slightly overlapping polaroids are successful. Keep captions physically attached to their respective photos and prevent overlap with the sidebar or another caption at every width. Maintain the gentle U-shaped arrangement on wide screens and a simple two-column or stacked layout when the space becomes tight. Use standard-size social icons, stable accessible links and larger invisible hit areas. Since every active album currently contains four images, disabled pagination arrows could be hidden until another page exists, subject to Victor's preference. Replace vague organization descriptions with short, specific involvement details confirmed by Victor.

**Notes to live by** — Keep the actual quotes and compact variable-height arrangement. The added eyebrow, subtitle, little illustrations and colored italics compete with the quotations. Remove the redundant eyebrow and use the quote itself as the focus. Consider one consistent paper tone and typography for the notes, retaining illustrations only where they contribute. This should feel like a personal notebook.

**Shelf** — The music, restaurants and movies already communicate taste through actual covers. Use plain section headings and consistent captions. The repeated stars/counts and pill labels resemble filters even though the collection is static. Remove redundant markers or retain them only if they perform a real action. Preserve Spotify, Beli, restaurant map links and movie information.

Relevant files — `src/components/AboutSection.jsx`, `AboutDetails.jsx`, `Sections.jsx`, `Sidebar.jsx`, `Shelf.jsx`, `src/styles/about-details.css`, `experience.css`, `community.css`, `philosophy.css`, `src/content/siteContent.js`.

### Photography

The painted entrance and editorial photo spread offer a different mood from the professional pages. Keep the signed Golden Gate portrait, existing artwork rotation and the warm photography palette.

- The source of `portfolioContent.js` identifies the current gallery photographs as stock placeholders. Replacing them with Victor's own photographs is the most important future improvement here. Use once-confirmed location/title information and preserve attribution for any third-party assets.
- Keep the photography entrance, while providing an obvious way to reach the gallery quickly. The existing keyboard skip link is a good foundation.
- The cover uses very small copy and pale text on medium brown. Increase the size of meaningful text and switch to a sufficiently dark ink or a darker cover tone that still fits the aesthetic. The portfolio headline can retain its editorial serif.
- Keep the responsive spread generator, two photo sizes, original crop ratios and full-image viewer. Use consistent captions and controls and make the filter labels readable on phones.
- The vinyl/top-song widget is archived for future photography work. Bring it back only if it fits an intentional music or photo-journal section and can provide accurate song information.

Relevant files — `src/pages/IntroPage.jsx`, `PortfolioPage.jsx`, `src/content/portfolioContent.js`, `src/styles/landing.css`, `portfolio.css`, `portfolio-spreads.css`.

## 4. Proposed design system

The site has an existing palette, radius scale, shadows, type family and motion variables in `src/App.css` and `src/styles/motion.css`. Consolidate the professional pages around those before introducing new tokens. The following values are starting points to test in context.

| Role | Proposed value |
| --- | --- |
| Canvas | White, with the existing very subtle warm grain and header gradient |
| Primary text | `#18181b` or `#3f3f46` |
| Body copy | `#52525b` (7.73:1 on white) |
| Secondary information | `#71717a` (4.83:1 on white) |
| Accent | `#875b3d` (5.84:1 on white), darker `#68432f` for emphasis |
| Active tint | Existing `#faf4ee` |
| Typography | Figtree, regular 400 and medium 500, 600 for section/card emphasis |
| Page or case-study heading | Fluid 32–46px, roughly 1.1–1.2 line height |
| Section heading | 24–30px, about 1.25 line height |
| Card title | 16–18px, medium or semibold |
| Body | 15–17px, line height 1.55–1.7, with deliberate reading width |
| Dates, metadata, captions | 13–14px, accessible secondary color, tabular numerals where dates/numbers align |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64, 96px roles |
| Outer page gutter | Fluid, preserve desktop alignment, 16–24px on phones |
| Shapes | 8–12px ordinary surfaces, larger 16–24px dialog/media corners, intentional pills for selection only |
| Borders / shadows | One light neutral border; modest shadows for raised photographs, popovers and dialogs |
| Icons | Consistent 16–20px outline icons with a shared stroke and accessible action names |

Use fewer layout alignment lines. Make the outside radius and inside radius visually coherent when nesting a cover within a frame. For simple rounded rectangles, the inner radius is approximately the outer radius minus the inset. Keep circular marks round and scope the global squircle rule to elements that actually benefit.

For normal body and informational text, WCAG 2.2 AA requires at least 4.5:1 contrast, with 3:1 for qualifying large text. For applicable controls, aim for 44 × 44 CSS-pixel touch areas and meet the 24 × 24 minimum target criterion or its defined exceptions. Use visible focus styles and honor reduced-motion preferences. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## 5. Motion and performance

The site already implements many of the requested Charles-style motion rules. Reuse `--motion-enter: 220ms`, `--motion-exit: 176ms`, `--motion-move: 240ms`, and `--motion-stagger: 30ms`. The major issue is the number of simultaneous decorative reveals and the visibility dependency they introduce.

| Interaction | Recommended treatment |
| --- | --- |
| Landing bridge | Keep the signature scene, measuring animation cost separately. |
| Cursor reveals | Make text and controls available from first render. Keep one brief decorative cursor sequence on the first visit to a relevant page, perhaps the featured visual or portrait. Let additional effects run over already-visible content and finish instantly on user interaction. Avoid per-item blocking reveals during scrolling. |
| Navigation pill | Keep the moving pill. Use the existing ~240ms movement curve and immediate active state. |
| Buttons | Keep quick 0.97 press scale. Let input respond immediately. |
| Dropdowns and dialogs | About 150–220ms opening with a fast start and gentle stop. Start near 0.95 scale when sensible; exit in roughly 176ms toward the trigger. |
| Job selection | Short overlapping crossfade or subtle translation in a stable panel. Use a 30ms stagger only on a few meaningful items. |
| Photo viewer and gallery filters | Keep the selected image's relationship to the originating position. Animate transform/opacity along a shallow arc, with direct control during dragging. |
| Autoplay and custom cursor | Preserve the distinctive ring, ensure native cursor fallback over text, controls and dialogs, and make repeating visual motion optional. |
| Reduced motion | Show all content and navigation without decorative movement. Use simple immediate states. |

Motion should retain useful feedback, preserve keyboard and touch access, and remain interruptible. The animation durations are proposals aligned with existing tokens and design research. [Charles's UX animation skill](https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-ux-animation/SKILL.md) · [Emil's animation principles](https://emilkowal.ski/ui/great-animations)

**Performance work**

- In `useCursorReveals.js`, avoid coupling content visibility to a JavaScript worker completing an animation. Bound concurrent animation work, measure geometry only as needed and cancel offscreen work. Keep the current once-per-refresh memory where useful.
- Keep the viewport-aware native video loading in `WorkBannerVideo.jsx`. Review other `WorkCover.jsx` video paths for the same behavior. Ensure posters load quickly, dimensions are reserved and failed videos fall back gracefully.
- Serve appropriately sized responsive thumbnails. Preserve high-quality originals for the photo viewer, use lossless conversion when needed, and visually compare any lossy WebP/AVIF conversions before adopting them.
- Measure real request sizes and animation traces before further optimizations. Consider lazy routes and local font hosting if the trace shows unnecessary startup cost. Use clear loading states only for content that actually loads asynchronously.
- Target good Core Web Vitals in the field at the 75th percentile — LCP ≤ 2.5s, INP ≤ 200ms and CLS ≤ 0.1. The local measurements in this audit are reveal observations, rather than Core Web Vitals measurements. [Google Web Vitals](https://web.dev/articles/vitals)

## 6. Design skills for Codex

Use a small, complementary set of skills instead of a large bundle of overlapping design instructions.

| Skill | Role in this project |
| --- | --- |
| **[charles-unslop](https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-unslop/SKILL.md)** | Primary design critique. Find signs of generic layouts and excess UI, use real screenshots, establish the improvement direction. |
| **[charles-design-principles](https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-design-principles/SKILL.md)** | Refine spacing, typography, alignment, color and state design. |
| [charles-polish](https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-polish/SKILL.md) | Final visual review after the main fixes. |
| [charles-ux-animation](https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-ux-animation/SKILL.md) | Review the existing transition choreography. |
| **[Emil Kowalski's skills](https://github.com/emilkowalski/skills)** | Use `emil-design-eng`, `remove-animations`, `review-animations` or `animation-performance` for targeted motion changes and verification. |
| **[Impeccable — Paul Bakaus](https://github.com/pbakaus/impeccable)** | Optional structured critique and technical audit. Use `critique`, `audit`, `distill`, `typeset`, `layout`, `adapt`, `harden`, and `polish` for specific components. Its [detector](https://impeccable.style/slop/) can flag recurring patterns. |
| **[Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines)** | Review accessibility, keyboard behavior, responsiveness, loading, form and interaction states with a concrete engineering checklist. |
| [Anthropic Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Useful for future new photography or creative pages that need distinctive art direction. |
| [Damir Sokolovsky's Unslop](https://github.com/heydamir/unslop) | Original reference for Charles's adaptation. Review alongside his skill when useful. |

My recommended combination is Charles for the visual critique, Emil for motion, and Vercel's guidelines plus WCAG for verification. Add Impeccable if ongoing automated design review would help as the project grows. Read each skill and its license before installation or execution. Detector scores are prompts for human review, with final decisions based on the portfolio's actual content and screenshots.

Charles's README documents this selective installation command for a later implementation session.

```sh
npx skills add LemonFace0309/charles-skills --skill charles-unslop
```

After installation and reloading the agent, a user can invoke `$charles-unslop` with a named page or component. Impeccable documents `npx impeccable install` and the Codex command `$impeccable critique`. These are optional future setup steps. [Charles's installation guide](https://github.com/LemonFace0309/charles-skills#install) · [Impeccable installation documentation](https://github.com/pbakaus/impeccable)

## 7. Implementation order

The following phases can be reviewed separately. Start with the highest-impact fixes and keep changes small enough to compare before and after.

| Phase | Changes | Acceptance criteria |
| --- | --- | --- |
| 1 — P0 | Record screenshots and existing behavior. Fix 320px About overflow, mobile navigation, text contrast and focus states. Rework blocking cursor reveals. | Primary content and navigation are available immediately on fresh loads. Pages fit at 320, 390, 768, 1024, 1440 and 1728px. All meaningful text and controls meet applicable contrast and touch-target requirements. |
| 2 — P1 | Record the existing visual design system and normalize type, spacing, borders, shadows and icons. Reduce redundant labels and preserve brand details. | Shared nav, section headings, captions, links and dialogs follow consistent rules at all sizes. |
| 3 — P1 | Build clear featured-project hierarchy, direct primary links and compact category browsing. Improve screenshots and technical evidence placement. | Visitors can understand at least one flagship project and reach its case study/demo quickly. All 24 existing project entries remain accessible, and metric labels stay accurate. |
| 4 — P1 | Add Work card role labels and tighten detail layouts. Improve video/poster behavior and attribution. Move About links earlier and refine mobile portrait layout. | Work roles, dates and outcomes are easy to scan; both résumés and professional/social links are easy to find. Dialogs and existing links continue to work. |
| 5 — P2 | Simplify Shelf and quote UI, polish polaroid spacing, and improve Photography contrast, controls and captions. Introduce personal photography as assets arrive. | Images and captions remain readable, albums are stable, photos open at full ratio and the photography sequence remains intentional. |
| 6 — P2 | Review motion, responsiveness, accessibility and performance together. Polish the remaining details and verify the production build. | No broken routes/assets or new console errors. Keyboard and touch interactions work. Reduced-motion mode is usable. All relevant checks pass and screenshots are approved. |

### Verification for each implementation phase

- Compare before and after screenshots at the listed viewport widths, with and without reduced motion. Test desktop Safari/Chromium and phone-sized touch behavior.
- Test the existing nav, browser back/forward, work dialog, experience selector, community archive/pagination/photo viewer, gallery filtering, portfolio art controls, and résumé/contact links.
- Test keyboard Tab/Shift+Tab, Enter, Escape, focus after dialogs, visible focus rings, and scroll boundaries for sections and tables.
- Check real contrast on colored backgrounds, image aspect ratios and actual tap areas. Use automated accessibility tools plus manual checks.
- Run `npm run check` (tests, production build, hosting checks) and `npm run lint`. Inspect failures and compare against the baseline.
- Measure loading and input responsiveness using browser tools, with a throttled mobile profile. Use field measurements later if sufficient actual visitor data exists.
- Ask a few people unfamiliar with the portfolio to find Victor's experience, open a relevant project and locate a résumé. Record where they hesitate as qualitative usability evidence. The [Nielsen Norman Group heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) provide a useful framework for reviewing status, navigation, feedback and simplicity.
- Review the phase with Victor before shipping major design changes. Follow the existing Git/hosting workflow for approved website updates.

## 8. Scope for a future implementation prompt

```text
Audit the named page at desktop and mobile sizes using the approved UI/UX
guide. Preserve Victor's existing visual identity, real content, verified
metrics, working routes, and user-requested interactions. Use the shared
design tokens and existing React components. Prioritize the listed phase,
show the visual result, and verify keyboard, touch, reduced-motion and
loading states. Keep the diff scoped and the implementation readable.
Run the existing checks before reporting the result.
```

The changes in this file are recommendations for review. The website source, existing assets, skills installation and deployment were untouched during the audit.


## 9. Implementation and verification

The approved design was implemented in five commits. The professional pages share the existing Figtree type, brown accent, consistent text roles, spacing and radius tokens. The ASCII bridge, portfolio paintings, polaroids and gallery layout retain their visual identity.

| Change | Result |
| --- | --- |
| Navigation and cursor reveals | Content is visible from the first render. Navigation remains usable on narrow screens, with one decorative cursor sequence per page visit cycle and reduced-motion support. |
| Featured projects | MarsTerrain leads with actual segmentation output, the 65.8% mean IoU result and direct links. All 24 projects remain available. |
| Work and About | Work cards display roles and summaries. One visible company preview can play at a time, with a pause control. Résumé and professional links appear before the portrait on mobile. |
| Personal sections | Community photo layout and captions adapt to screen size. Pagination appears when there is a second page. Quotes have a consistent paper treatment, Shelf headings are plain, and photography controls are readable. |
| Performance and motion | The navigation indicator animates with transforms. Detail changes use short overlapping opacity and translation transitions. The ring cursor falls back to the native cursor on interactive controls and honors changes to reduced-motion settings. |

The five large display photos use lossless WebP encoding after downsampling to a maximum dimension of 1,200 pixels. All original assets remain available, and the community lightbox opens the original. The decoded WebP previews were checked against the resized source pixels. The MarsTerrain screenshot uses a full-resolution, pixel-identical WebP preview.

| Asset | Original transfer | Display transfer |
| --- | ---: | ---: |
| About portrait | 5.47 MB | 0.87 MB |
| Four Hackathons photographs | 15.05 MB | 4.18 MB |
| MarsTerrain result screenshot | 1.08 MB | 0.64 MB |

Local production-preview checks passed on Chromium at 320, 390, 768, 1024, 1440 and 1728 px, and on Playwright WebKit at 390 and 1440 px. The checks included navigation, layout overflow, project and photo dialogs, keyboard selection, focus restoration, gallery filters, archive disclosure, preview playback and reduced motion. The axe-core WCAG A/AA scan reported no violations on the eight tested routes in Chromium. The six repository tests, production build, hosting validation and lint all passed.

The image transfer measurements come from the local browser and asset files. A throttled mobile Chromium run also confirmed delivery of the smaller display assets. Field Core Web Vitals and usability feedback from independent visitors have yet to be measured. The photography gallery currently contains credited sample photographs pending Victor's own photography collection.
