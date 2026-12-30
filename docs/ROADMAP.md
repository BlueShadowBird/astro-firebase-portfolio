# Implementation Roadmap

Keep the implementation incremental. Do not attempt to build every page
and populate every content record in one pass.

## Phase 1 --- Repository and foundation

-   Inspect the existing repository.
-   Confirm Astro and TypeScript setup or create the smallest suitable
    starter.
-   Configure Tailwind CSS if appropriate for the current Astro version.
-   Set up formatting, linting, type checking, and build scripts only
    where useful.
-   Establish the dark minimal design foundation.
-   Configure bilingual routing/content strategy.
-   Confirm local production build works.

## Phase 2 --- Core layout and navigation

-   Build responsive site layout.
-   Add main navigation and footer.
-   Add language detection, manual switcher, and persisted manual
    preference.
-   Add page metadata and baseline SEO.
-   Implement accessibility foundations.

## Phase 3 --- Content model

-   Add content schemas for projects, experience, certifications,
    activities, technologies, and article metadata.
-   Add stable IDs.
-   Add build-time reference validation.
-   Seed only verified content; use explicit TODO placeholders for
    missing facts.

## Phase 4 --- Core pages

-   Home and its agreed sections.
-   Projects list and project detail pages.
-   Experience page.
-   Certifications page.
-   Simple About page.
-   Simple Contact section/page.

Do not create an internal Articles page or Skills entity pages.

## Phase 5 --- Interactions and polish

-   Featured project selection.
-   Homepage activity feed (maximum 5).
-   Entity activity-history dialog.
-   Skills summary generated from technology inventory.
-   Medium external article links.
-   Responsive and accessibility review.

## Phase 6 --- Deployment

-   Configure Firebase Hosting.
-   Configure GitHub Actions deployment.
-   Store deployment credentials securely in repository secrets.
-   Verify production build and deployed routes.
-   Check both languages and mobile layouts.

## Phase 7 --- Content and asset completion

-   Verify all experience details and dates.
-   Complete project descriptions and contributions.
-   Add credential files, badges, and verification links.
-   Curate Medium articles.
-   Add genuine project screenshots where available.
-   Create optional visual assets (profile image, logo,
    abstract/typographic project covers) with an AI design workflow if
    desired.

## Definition of done for v1

-   Site builds successfully.
-   Both languages work with the agreed detection and fallback behavior.
-   Main navigation works.
-   Core project and experience content is accurate.
-   Invalid references fail the build with useful messages.
-   Activity feed and entity history reuse the same activity data.
-   Contact links work.
-   Site is responsive, accessible at a practical baseline, and deployed
    to Firebase Hosting.
-   No placeholder facts are presented as real information.
