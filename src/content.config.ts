import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: file('src/data/work.yaml'),
  schema: z.object({
    order: z.number(),
    company: z.string(),
    short: z.string(),
    role: z.string(),
    start: z.string().regex(/^\d{4}-\d{2}$/),
    end: z.string().regex(/^\d{4}-\d{2}$/).optional(),
    dates: z.string(),
    place: z.string(),
    summary: z.string(),
    figures: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
    details: z.array(z.string()).min(1),
    tools: z.array(z.string()).min(1),
  }),
});

const openSource = defineCollection({
  loader: file('src/data/open-source.yaml'),
  schema: z.object({
    order: z.number(),
    project: z.string(),
    repo: z.url(),
    change: z.string(),
    effect: z.string(),
    pull: z.object({ label: z.string(), url: z.url() }),
  }),
});

const projects = defineCollection({
  loader: file('src/data/projects.yaml'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    summary: z.string(),
    note: z.string(),
    tools: z.array(z.string()).min(1),
    link: z.url().optional(),
  }),
});

const skills = defineCollection({
  loader: file('src/data/skills.yaml'),
  schema: z.object({
    order: z.number(),
    group: z.string(),
    items: z.array(z.string()).min(1),
  }),
});

export const collections = { work, projects, openSource, skills };
