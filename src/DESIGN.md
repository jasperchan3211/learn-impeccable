# Design rules for this teaching workspace

Every lesson and reference page follows these rules. Built from the `impeccable` and `diagram-design` skills, with Jasper's preferences applied.

## Look
- Light, warm paper (`#f6f4ef`), ink `#1d2433`, one coral accent `#bf4520` used on 1–2 focal things per page.
- Headings: **Bricolage Grotesque 700**, tight tracking. Body: **Geist**. Numbers and money: **Geist Mono**, tabular.
- No thin serif headings, no eyebrow/kicker above headings, no emoji icons, no coloured side-stripe callouts, no shadows.
- One container style (`.panel`), used sparingly. Hairline rules separate sections.

## Visual first
- Every lesson shows the idea as a **diagram or chart** (inline SVG, diagram-design rules: orthogonal connectors, masked labels, legend strip, ≤9 nodes, ≤2 coral elements, `role="img"` + title/desc).
- Use Jaserie app examples (fulfil, finance, ads, jaserie.com) in diagrams, tables and quizzes.
- Prefer interactive pieces that update a diagram (e.g. picker lights up the command map).

## Fit every screen (phone, iPad, desktop)
- Diagrams, charts and fill-in fields must fit 100% of the screen width with **no sideways scrolling**. Build them in fluid HTML/CSS (grid, % widths, clamp() type), not fixed-width SVG with min-width.
- Desktop/iPad landscape (≥980px): put the tool beside its diagram in a `.duo` grid (e.g. scenario picker beside the command map, which stays sticky). Phones: stack them.
- Touch targets ≥40px tall; inputs ≥16px text (stops iPhone zoom).
- Before sending, measure `scrollWidth - clientWidth` = 0 at 360, 390, 820, 1180 and 1440px, and look at phone + iPad screenshots.

## Reuse
- Shared files in `assets/`: `style.css`, `quiz.js`, `impeccable.css` + `impeccable.js` (formula, layer stack, 4-step loop, group bars, command map, loudness dial, scenario picker, copy answers).
- Add new diagrams to `impeccable.js`, not inline in one lesson.

## Lesson shape (about 10 minutes)
Title + one-line dek + facts row → idea + diagram → interactive practice → quiz (equal-length answers, varied correct position) → one real Jaserie task → read next (impeccable.style docs page) → ask-the-teacher line → sources.

## Saving answers
- Every lesson has a **Copy my answers** button that copies everything Jasper entered (picker first tries, quiz first-try score and misses, task notes) as plain text for Telegram. Answers otherwise live only in that browser.
- When he pastes them, save them as a learning record in `learning-records/` and use them to plan the next lesson.

## Publishing
- Local source of truth is this folder. `./publish.sh "msg"` copies the site to ~/learn-impeccable (GitHub Pages) and pushes. Interactive maps are Archify HTML in `diagrams/`.
- Check the render at desktop and 600px width before sending.
