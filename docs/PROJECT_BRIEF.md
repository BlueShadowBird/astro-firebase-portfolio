# Project Brief

## 1. Overview

Create a bilingual personal portfolio website that presents the owner as
a Software Engineer with experience in Java application development for
banking tools, production technical support for business-critical
banking applications, subsequent native Android development, and ongoing
exploration of software engineering, cloud, AI, and automation.

The portfolio is a professional presentation site, not a blog platform
or a full CV replacement.

## 2. Goals

-   Help recruiters and hiring managers quickly understand the owner's
    background and capabilities.
-   Give potential clients a clear view of selected work and project
    contributions.
-   Present professional experience honestly, especially the distinction
    between production support and software development.
-   Make projects, credentials, and professional updates easy to browse.
-   Allow content to be updated through files in the Git repository
    without editing UI code.

## 3. Audience and opportunities

Primary audiences: - Recruiters and hiring managers. - Potential clients
and collaborators.

Opportunity preferences to communicate: - Remote roles in Indonesia and
internationally. - Freelance and project-based opportunities.

Do not imply that the owner is available for onsite work unless
explicitly confirmed.

## 4. Positioning and narrative

Use a personal, first-person storytelling tone.

The professional narrative should communicate this progression without
overstating it:

1.  Java application development for banking tools.
2.  Production technical support for business-critical banking
    applications, including reliability, troubleshooting, operational
    stability, and understanding mission-critical systems.
3.  Subsequent native Android application development using Kotlin.
4.  Continued exploration of software engineering, architecture, cloud,
    AI, and automation.

Keep application development and production technical support as distinct
responsibilities. Do not describe the 2015–2020 production-support role
as software development.

Working narrative direction (not final copy):

> A journey from developing Java banking tools, to supporting reliable
> enterprise systems, to building Android applications and exploring new
> ways to solve real-world problems.

## 5. Language

-   Provide English and Indonesian versions.
-   Detect the browser language.
-   Use Indonesian when the browser language is Indonesian (`id`).
-   Use English when the browser language is English (`en`).
-   Fall back to English for unsupported or unavailable browser
    languages.
-   Provide a visible manual language switcher. A manual selection
    should take precedence over automatic detection on later visits.

English is not the only supported language; ensure both versions are
maintained for user-facing content.

## 6. Visual direction

-   Minimal Professional.
-   Dark theme as the initial visual direction.
-   Personal and approachable, but still suitable for professional
    evaluation.
-   Clear typography, restrained visual effects, adequate whitespace,
    and responsive layouts.
-   Avoid gimmicky terminal aesthetics, excessive animation, and visual
    clutter.

Exact tokens, typography, spacing, and component details may be chosen
during implementation as long as they follow this direction.

## 7. Site map and navigation

Main navigation: - Home - Projects - Experience - Certifications -
About - Contact

Skills and Articles are not main navigation items. They are discoverable
from the homepage.

Initial content destinations: - Projects list and individual project
detail pages. - Experience list/page with separate entries for each
role. - Certifications page with three categories. - About page as a
simple, independent page. - Contact information without a contact
form. - Articles link directly to Medium; no internal Articles listing
or article-detail page is required for v1.

## 8. Homepage composition

In this order:

1.  Hero: first-person story, short introduction, links to Projects and
    Contact.
2.  Featured Projects: maximum 3, selected manually.
3.  Professional Activity Feed: maximum 5 published activities, newest
    first by `occurredAt`.
4.  Experience Highlights: maximum 3 recent positions.
5.  Skills & Technologies: grouped summary derived from the central
    technology inventory.
6.  Certifications Highlights: selected credentials.
7.  Selected Articles: curated Medium links.
8.  Contact.

The homepage is a summary and discovery surface. Full details remain on
the relevant pages or external platforms.

## 9. Projects

Use two categories only: - Personal - Professional

Each project has a detail page. A project detail may include: -
Overview - Problem and solution - Key features - Technical
architecture - Personal contribution - Challenges and solutions - Links
and media - Related activity history

These sections are optional. Do not force empty sections or invent
content.

Show up to 3 manually selected featured projects on the homepage. Other
projects remain available from the Projects page.

Project covers and image galleries are optional. Use genuine screenshots
when available. For projects without imagery, use a consistent abstract
or typographic fallback. Any reconstructed UI must be clearly labelled
as a conceptual visualization, never as an actual screenshot.

## 10. Experience

-   Every employer/position is a separate entry.
-   Do not combine different employers into one entry.
-   Sort entries newest first.
-   Homepage shows up to 3 recent positions and links to the full
    Experience page.
-   Describe actual responsibilities and contributions accurately.
-   Production support work may highlight incident investigation,
    troubleshooting, log/database analysis, application operations,
    reliability, and collaboration only where supported by verified
    experience.

## 11. Certifications

Use one Certifications page with three sections: 1. Professional
Certifications 2. Course Completion 3. Training & Programs

Show credentials transparently: - Expired professional certifications
may remain visible with an `Expired` status. - Do not mark a
course-completion certificate expired solely because it is old. - Show
verification links, credential IDs, certificate files, or digital badges
when available. - Do not invent credential IDs or verification URLs.

## 12. Articles

-   Medium is the external publishing platform.
-   Curate article metadata locally for homepage display and activity
    references.
-   Clicking an article opens its original Medium URL.
-   Do not build internal article detail pages or a dedicated Articles
    page for v1.

## 13. Skills and technologies

-   Skills are metadata/tags, not individual entity pages.
-   Maintain a central technology inventory with stable IDs, display
    names, and categories.
-   Projects and other content refer to technology IDs.
-   Build the Skills section/page from the inventory and references
    rather than manually duplicating technology labels.
-   Distinguish context of use: professional experience, projects, or
    exploration.
-   Avoid unsupported proficiency labels such as Expert or Advanced.

## 14. Activity feed

-   Activities are separate records describing meaningful professional
    events, not a code changelog.
-   Each activity has an event date (`occurredAt`) that controls
    timeline ordering.
-   Show only published activities.
-   Homepage shows at most 5 newest activities.
-   Each activity may link to one or more related entities or an
    external source; a relation is optional.
-   Do not create a global activity archive or "View all activity" link
    for v1.
-   Entity detail pages have a button to open the entity's activity
    history in a dialog.
-   The dialog is hidden by default and displays all activities related
    to that entity.
-   Reuse the same activity records in both contexts.

## 15. Contact

Keep contact simple: - Email (`mailto:`). - LinkedIn. - GitHub. -
Medium.

No contact form, backend, or database is needed for v1. Do not invent
missing contact URLs or email addresses.

## 16. Non-goals for v1

-   CMS or browser-based content editor.
-   Backend API or application database.
-   Internal blogging platform.
-   Internal article detail pages.
-   Global activity archive.
-   Contact form.
-   Complex skill proficiency/rating system.
-   Overly elaborate animation or interaction systems.

## 17. Success criteria

-   The site communicates the owner's professional story clearly and
    honestly.
-   Visitors can reach project details and contact links easily.
-   Both languages work consistently.
-   Content can be added or edited without rewriting UI components.
-   Invalid content references are caught during build.
-   The site is responsive, accessible, performant, and deployable to
    Firebase Hosting.
