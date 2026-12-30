# AGENTS.md

## Project purpose

Build and maintain a bilingual, minimal professional portfolio for a
Software Engineer. The site is intended for recruiters, hiring managers,
and potential clients in Indonesia and internationally.

The portfolio should present the owner's real experience accurately. Do
not invent responsibilities, achievements, metrics, project features,
dates, credentials, or technical proficiency.

## Read these project documents first

-   `docs/PROJECT_BRIEF.md` --- goals, audience, scope, and agreed
    product decisions.
-   `docs/CONTENT_GUIDE.md` --- content model, editorial rules, and
    information still requiring verification.
-   `docs/OWNER_CONFIRMED_BASELINE.md` --- latest owner-confirmed
    profile facts and corrections to earlier draft notes. This file
    takes precedence over older conflicting content notes.
-   `docs/ARCHITECTURE.md` --- agreed technical direction and
    implementation boundaries.
-   `docs/DESIGN_DIRECTION.md` --- visual and interaction principles.
-   `docs/ROADMAP.md` --- suggested implementation order.

If a document conflicts with this file, follow the more specific project
decision in the relevant document and flag the conflict rather than
silently guessing.

## Core principles

1.  Keep the implementation simple. Avoid over-engineering, unnecessary
    abstractions, premature CMS/backend/database work, and dependencies
    that do not provide clear value.
2.  Prefer readable, maintainable code and conventional Astro patterns.
3.  Keep content separate from presentation. Content should be easy to
    edit without changing UI components.
4.  Treat content accuracy as essential. Use placeholders or ask for
    confirmation when information is missing.
5.  Do not add features or expand scope without a clear reason.
6.  Make the site responsive, accessible, performant, and search-engine
    friendly.
7.  Preserve the agreed minimal professional visual direction.

## Technical direction

-   Astro with TypeScript.
-   Static Site Generation.
-   Firebase Hosting.
-   GitHub repository and GitHub Actions deployment workflow.
-   Tailwind CSS is the current styling direction; confirm the
    repository state before adding or changing dependencies.
-   Use file-based content. Prefer Astro Content Collections and schema
    validation where they simplify content management.
-   No application backend, database, or CMS is required for the initial
    version.

## Content integrity and validation

-   Use stable IDs for content records and references.
-   Maintain one central technology inventory; project and experience
    content should reference technology IDs rather than repeating
    technology names and metadata.
-   Validate references at build time. A missing or invalid required
    reference must fail the build with a useful file-specific error.
-   Treat optional presentation assets and optional metadata as warnings
    or allowed omissions, not automatic build failures.
-   Do not silently drop unresolved references.
-   Keep activity records as separate content from the entities they
    describe. Reuse the same activity data in the homepage feed and an
    entity's activity-history dialog.

## UX decisions

-   The site is bilingual: Indonesian and English.
-   Detect the browser language: use Indonesian for `id`, English for
    `en`; use English as the fallback for unsupported or unavailable
    languages.
-   Provide a visible manual language switcher. A manual choice should
    take precedence over automatic detection on subsequent visits.
-   Main navigation: Home, Projects, Experience, Certifications, About,
    Contact.
-   Skills and Articles are discoverable from the homepage, not main
    navigation items.
-   Articles link directly to the original Medium pages; do not build
    internal article detail pages for the initial version.
-   Contact is simple and has no contact form for the initial version.

## Homepage decisions

Use this order: 1. Hero with first-person storytelling. 2. Featured
Projects (maximum 3, selected manually). 3. Professional Activity Feed
(maximum 5 published activities, newest first by event date). 4.
Experience Highlights (maximum 3 recent positions). 5. Skills &
Technologies. 6. Certifications Highlights. 7. Selected Articles
(external Medium links). 8. Contact.

Keep homepage sections concise. Detailed information belongs on the
relevant entity pages.

## Entity and activity behavior

-   Project categories: `Personal` and `Professional`.
-   Each project has a detail page. Project-detail sections are optional
    and should only appear when relevant and supported by verified
    content.
-   Experience entries are separate for each employer/position; do not
    merge different employers into one entry.
-   Certification categories: Professional Certifications, Course
    Completion, and Training & Programs.
-   Expired credentials may remain visible, but their status must be
    transparent. Do not treat course-completion certificates as expired
    merely because they are old.
-   Project cover images and galleries are optional. Never fabricate a
    screenshot or present a conceptual mockup as a real product
    screenshot.
-   An entity's activity history is hidden by default and opened through
    a button in a dialog/modal. Show all related activities in that
    dialog; make the dialog scrollable and mobile-friendly.
-   The homepage feed has no global "view all activity" destination.
    Each activity links to its related entity or external source when
    applicable. Activities may have no related entity.
-   Do not create duplicate activity records for the homepage and entity
    history.

## Before implementation

1.  Inspect the existing repository and preserve useful existing work.
2.  Identify missing or conflicting requirements.
3.  Propose only necessary dependencies and implementation steps.
4.  Implement in small, verifiable increments.
5.  Run the available checks and production build.
6.  Summarize changed files, checks run, and any unresolved content
    placeholders.

Do not claim deployment succeeded unless the deployment command or
workflow confirms it.
