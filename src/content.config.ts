import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

const localized = z.object({ en: z.string().min(1), id: z.string().min(1) });
const technologies = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/technologies' }),
  schema: z.object({ id: z.string(), name: localized, category: localized, contexts: z.array(z.enum(['professional', 'project', 'exploration'])) }),
});
const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: z.object({ id: z.string(), title: localized, summary: localized, category: z.enum(['personal', 'professional']), featured: z.boolean(), featuredPriority: z.number().int().positive().optional(), status: z.enum(['draft', 'published']), technologyIds: z.array(z.string()), links: z.array(z.object({ label: localized, url: z.string().url() })).optional(), role: localized.optional(), clientContext: localized.optional(), problem: localized.optional(), scope: localized.optional(), workflow: z.array(localized).optional(), features: z.array(localized).optional(), contributions: z.array(localized).optional(), contribution: localized.optional(), outcome: localized.optional(), statusNote: localized.optional(), verificationNote: localized.optional() }),
});
const experience = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/experience' }),
  schema: z.object({ id: z.string(), title: localized, employer: localized, period: localized, sortDate: z.string().date().optional(), summary: localized, status: z.enum(['draft', 'published']), technologyIds: z.array(z.string()) }),
});
const certifications = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/certifications' }),
  schema: z.object({ id: z.string(), name: localized, issuer: localized, category: z.enum(['professional-certification', 'course-completion', 'training-program']), issuedAt: z.string().optional(), expiresAt: z.string().optional(), credentialStatus: z.enum(['active', 'expired', 'unknown']).optional(), status: z.enum(['draft', 'published']), verificationUrl: z.string().url().optional() }),
});
const activities = defineCollection({
  loader: file('./src/content/activities/index.json'),
  schema: z.object({ id: z.string(), title: localized, description: localized, occurredAt: z.string().date().optional(), published: z.boolean(), relatedEntityIds: z.array(z.string()).default([]), externalUrl: z.string().url().optional() }).superRefine((activity, context) => {
    if (activity.published && !activity.occurredAt) context.addIssue({ code: 'custom', message: 'Published activities must include occurredAt.' });
  }),
});
const articles = defineCollection({
  loader: file('./src/content/articles/index.json'),
  schema: z.object({ id: z.string(), title: localized, summary: localized.optional(), author: localized.optional(), publishedAt: z.string().optional(), readingTimeMinutes: z.number().positive().optional(), url: z.string().url().optional(), featured: z.boolean(), verificationNote: localized.optional() }).superRefine((article, context) => {
    if (article.featured && !article.url) context.addIssue({ code: 'custom', message: 'Featured articles must include the original URL.' });
  }),
});

export const collections = { technologies, projects, experience, certifications, activities, articles };
