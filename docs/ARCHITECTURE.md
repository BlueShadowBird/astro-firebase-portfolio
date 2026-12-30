# Architecture Notes

## 1. Agreed technical direction

-   Framework: Astro.
-   Language: TypeScript.
-   Rendering: Static Site Generation.
-   Hosting: Firebase Hosting.
-   Repository: GitHub.
-   Deployment direction: GitHub Actions to Firebase Hosting.
-   Styling direction: Tailwind CSS.
-   Content: file-based and committed to the repository.
-   No backend, application database, or CMS for v1.

Confirm the current repository and supported package versions before
implementation. Do not add dependencies without a clear need.

## 2. Content approach

Use local Markdown/MDX for long-form entity content where useful and
YAML/JSON frontmatter or data files for structured metadata.

Astro Content Collections with schema validation are the preferred
starting point if they fit the content. Keep the implementation
conventional and avoid creating a custom content framework.

Suggested logical content groups: - `projects` - `experience` -
`certifications` - `activities` - `technologies` - `articles` (metadata
only; links to Medium)

The exact physical folder layout is an implementation choice. Keep it
easy for a human and AI coding agent to understand.

## 3. IDs and references

-   Give each record a stable ID.
-   Use IDs for references between content records.
-   Do not rely on display titles or filenames as relationship keys.
-   Project and experience records may reference technology IDs.
-   Activity records may reference one or more entities or an external
    URL.
-   Articles are external records; they do not need internal detail
    pages.
-   Relationships should be optional when the content does not have a
    meaningful relation.

## 4. Central technology inventory

Maintain one central technology inventory containing stable ID, display
name, category, and context of use.

Other content should refer to technology IDs rather than duplicating
names or categories. The Skills section/page should be generated from
this inventory and the usage references.

Do not create one file or route per technology.

## 5. Build-time validation

Use schema validation for required fields and types. Add a small
reference-integrity check for IDs that point to other records.

Required integrity rules: - IDs must be unique within the relevant
content group. - Every referenced technology ID must exist. - Every
referenced internal entity ID must exist. - Invalid required references
must fail the build with a clear error identifying the source file and
invalid ID. - Optional content such as cover images, credential URLs,
and gallery items may be absent without failing the build. - Warnings
should be used for incomplete optional metadata.

Do not build a generic validation framework. Use the simplest
maintainable implementation that works with the chosen Astro content
APIs.

## 6. Activity rendering

The same activity record powers: - The homepage Professional Activity
Feed. - The activity-history dialog on a related entity detail page.

Homepage: - Published activities only. - Maximum 5. - Sort newest first
by `occurredAt`. - No global activity archive or "View all activity"
link.

Entity detail: - Activity history is hidden by default. - A button opens
a dialog/modal. - Show all activities related to that entity. - Dialog
content can scroll independently. - On mobile, use a full-screen dialog
or similarly usable responsive presentation.

## 7. Localization

-   Support English and Indonesian content.
-   Detect browser language.
-   `id` selects Indonesian.
-   `en` selects English.
-   Unsupported or unavailable languages fall back to English.
-   Provide a manual language switcher.
-   Persist a manual choice so browser detection does not override it on
    later visits.

Use a simple route or content organization for localization. Choose the
least complex approach compatible with Astro and static hosting; avoid
unnecessary runtime localization frameworks.

## 8. Hosting and deployment

Deploy the static build output to Firebase Hosting.

Use GitHub Actions for build and deployment when repository credentials
and Firebase project configuration are available. Keep secrets out of
source control and document required repository secrets/environment
configuration.

Do not commit service account keys, API secrets, or private credentials.

## 9. SEO, accessibility, and performance

Implement baseline: - Page titles and descriptions. - Canonical URLs and
social sharing metadata where appropriate. - Sitemap and robots
configuration. - Semantic HTML and keyboard-accessible
navigation/dialogs. - Visible focus states and sufficient color
contrast. - Descriptive alternative text for meaningful images. -
Responsive images and sensible image formats/sizes. - Avoid unnecessary
client-side JavaScript. - Respect reduced-motion preferences.

## 10. Implementation boundaries

-   No database or backend for v1.
-   No CMS.
-   No contact form.
-   No internal article pages.
-   No global activity archive.
-   No separate entity pages for each skill or technology.
-   No elaborate generic relationship engine.
-   Prefer a small number of understandable components over premature
    component abstraction.
