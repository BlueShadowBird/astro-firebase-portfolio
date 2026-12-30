import { getCollection } from 'astro:content';

export async function getPortfolio() {
  const [projects, experience, certifications, activities, technologies, articles] = await Promise.all([
    getCollection('projects'), getCollection('experience'), getCollection('certifications'),
    getCollection('activities'), getCollection('technologies'), getCollection('articles'),
  ]);
  const groups = { projects, experience, certifications, activities, technologies, articles };
  const ids = new Map<string, Set<string>>();
  for (const [group, records] of Object.entries(groups)) {
    const seen = new Set<string>();
    for (const record of records) {
      const id = record.data.id;
      if (seen.has(id)) throw new Error(`[content/${group}/${record.id}] duplicate stable ID "${id}"`);
      seen.add(id);
    }
    ids.set(group, seen);
  }
  const technologyIds = ids.get('technologies')!;
  for (const [group, records] of Object.entries({ projects, experience })) {
    for (const record of records) for (const id of record.data.technologyIds) {
      if (!technologyIds.has(id)) throw new Error(`[content/${group}/${record.id}] unknown technology ID "${id}"`);
    }
  }
  const entityIds = new Set([...ids.get('projects')!, ...ids.get('experience')!, ...ids.get('certifications')!]);
  for (const activity of activities) for (const id of activity.data.relatedEntityIds) {
    if (!entityIds.has(id)) throw new Error(`[content/activities/${activity.id}] unknown related entity ID "${id}"`);
    const entity = [...projects, ...experience, ...certifications].find((record) => record.data.id === id);
    if (activity.data.published && entity && 'status' in entity.data && entity.data.status !== 'published') {
      throw new Error(`[content/activities/${activity.id}] published activity references unpublished entity ID "${id}"`);
    }
  }
  return { projects, experience, certifications, activities, technologies, articles };
}

export type Language = 'en' | 'id';
export const languageFromPath = (path: string): Language => path.startsWith('/id/') || path === '/id' ? 'id' : 'en';
