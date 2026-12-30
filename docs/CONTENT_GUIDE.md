# Content Guide

> **Current source of truth:** Read `OWNER_CONFIRMED_BASELINE.md` before
> editing or publishing profile content. It supersedes conflicting
> candidate notes below. In particular, the bank names in older notes
> are Wirecard clients, not separate employers; Connect Word is outside
> the initial portfolio scope; the initial credentials are AWS Cloud
> Practitioner and AWS re/Start Graduate; and the Barcode PM Check
> client must remain anonymized. Older candidate details are not
> approved for publication unless they appear in the current baseline.

## 1. Editorial principles

-   Use accurate, verifiable information.
-   Never inflate responsibilities, seniority, technical depth, project
    outcomes, or ownership.
-   Clearly distinguish professional experience, personal projects, and
    exploration.
-   Prefer concrete descriptions over generic claims.
-   Do not publish private client, employer, banking, or customer
    information.
-   If a fact is unknown, leave it out or mark it for confirmation. Do
    not guess.

## 2. Content types

Initial content groups:

-   Projects
-   Experience
-   Certifications
-   Articles metadata (external Medium links; not internal article
    pages)
-   Activities
-   Technology inventory

About and contact content may be simple standalone page data.

Personal tools and experiments can initially be represented as Personal
Projects where appropriate. Do not create a separate content system
unless the actual content volume justifies it.

## 3. Projects

The initial portfolio scope is the three selected projects in
`OWNER_CONFIRMED_BASELINE.md`. Do not publish other earlier candidates
or experiments in v1. Project detail sections remain optional. Use the
owner-confirmed project facts and keep the Barcode PM Check client
anonymized. Internal implementation details outside the professional
project summary are not required.

## 4. Experience

The current employment history contains two positions at PT. Wirecard
Technologies Indonesia (DH PT. Aprisma Indonesia): Application Developer
(February–December 2014), then Production Technical Support
(January 2015–July 2020). The named banks were clients supported during
the latter role, not separate employers. See the current baseline for
confirmed duties and technology references. Do not describe production
support as software development.

## 5. Professional profile and career narrative

Use first-person voice. The confirmed progression is Java application
development for banking tools, production technical support for
business-critical banking systems, then native Android development with
Kotlin. Keep development and production support responsibilities
distinct. See the owner-confirmed baseline for current profile copy.

## 6. Certifications and learning

For v1, display AWS Certified Cloud Practitioner (expired June 21, 2026)
and AWS re/Start Graduate. Use the Credly verification URL recorded in
`OWNER_CONFIRMED_BASELINE.md`. Do not add other older candidate
credentials unless the owner requests them later.

For each credential, collect when available: - Name - Issuer -
Category - Issue date - Expiration date (only if applicable) -
Credential ID - Verification URL - Certificate file - Badge image

Keep expired credentials visible when useful, with transparent status.
Course completion is not automatically expired.

## 7. Technology inventory

Maintain one central inventory with stable IDs, localized display names,
category, and context of use. The owner-confirmed categories are Java / Web
Development professional experience, Android Development, and Other
Technologies. Use `src/content/technologies/` as the current inventory and
reference IDs from projects and experience. Distinguish professional
experience, project work, and exploration; do not add proficiency levels
or unrelated candidate technologies from earlier drafts.

## 8. Articles

Use the single Medium article listed in `OWNER_CONFIRMED_BASELINE.md`.
Link directly to its original URL and use the owner-provided date,
reading time, and summary. Do not create an internal article page.

## 9. Activity editorial policy

An activity should represent a meaningful professional event, for
example: - Started or released a project. - Completed a significant
feature. - Published an article. - Earned a credential. - Reached a
meaningful milestone in an experiment.

Do not use the feed as a code changelog. Avoid trivial events such as
typo fixes, variable renames, and routine dependency updates.

Each activity should include: - Stable ID - Title - Event date
(`occurredAt`) - Short description - Optional related entity
references - Optional external URL - Published flag

The event date controls chronological ordering, not the date the file
was created or committed.

## 10. Unknown information and content review

Use the remaining verification list in `OWNER_CONFIRMED_BASELINE.md`.
The confirmed contact links, consolidated employer history, selected
projects, initial certification, and article URL are already recorded
there. Never invent missing dates, credential links, features, or assets.
